// Tumblr 公式エクスポートを tumblr-to-notion が解析した data/posts.json から、ギャラリー対象タグの投稿を取り込む。
// 画像は幅 MAX_WIDTH 以下の webp にして public/static/tumblr/ へ (既にあれば作り直さない)、メタは src/api/tumblrPosts.ts へ。
// 使い方: bun script/importTumblrExport.ts [tumblr-to-notion の data ディレクトリ]
//   public/static/tumblr/ は git に積まない (R2 が正本)。取り込んだら node script/syncImagesToR2.ts で上げる
// D-0030: 画像は Notion を経由せず export から直接取り込む (Notion の画像 URL は約 1 時間で失効するため)
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'fs'
import { resolve } from 'path'
import sharp from 'sharp'
import { galleryTags } from '../src/api/galleryTags'
import type { GalleryPost } from '../src/types'

type ExportPost = {
	id: string
	blog: string
	title: string
	tags: string[]
	date: string
	media: string[]
	originalUrl: string
}

const DATA_DIR = resolve(process.argv[2] ?? resolve(__dirname, '../../tumblr-to-notion/data'))
const IMAGE_DIR = resolve(__dirname, '../public/static/tumblr')
const OUT_PATH = resolve(__dirname, '../src/api/tumblrPosts.ts')
// 元画像は最大 4000px 級で合計 94MB ある。表示は /cdn-cgi/image の 1800 幅が上限なので 2000 で十分
const MAX_WIDTH = 2000
const WEBP_QUALITY = 85
const STILL_IMAGE = /\.(png|jpe?g|webp)$/i
// gif はアニメーションを保つため変換せずそのままコピーする
const GIF = /\.gif$/i

const targetTags = new Set(galleryTags.map((tag) => tag.tumblrTag.toLowerCase()))

const importImage = async (post: ExportPost, file: string, index: number): Promise<string | null> => {
	const source = resolve(DATA_DIR, post.blog, 'media', file)
	if (GIF.test(file)) {
		const name = `${post.id}-${index}.gif`
		if (!existsSync(resolve(IMAGE_DIR, name))) writeFileSync(resolve(IMAGE_DIR, name), readFileSync(source))
		return `/static/tumblr/${name}`
	}
	if (!STILL_IMAGE.test(file)) return null
	const name = `${post.id}-${index}.webp`
	const output = resolve(IMAGE_DIR, name)
	if (!existsSync(output)) {
		await sharp(source).resize({ width: MAX_WIDTH, withoutEnlargement: true }).webp({ quality: WEBP_QUALITY }).toFile(output)
	}
	return `/static/tumblr/${name}`
}

const toGalleryPost = async (post: ExportPost): Promise<GalleryPost> => {
	const images = await Promise.all(post.media.map((file, index) => importImage(post, file, index)))
	return {
		id: post.id,
		title: post.title,
		blog: post.blog,
		tags: post.tags,
		date: post.date,
		originalUrl: post.originalUrl,
		images: images.filter((src): src is string => src !== null),
	}
}

const generateDataFile = (posts: GalleryPost[]) =>
	[
		"import type { GalleryPost } from '../types'",
		'',
		'// script/importTumblrExport.ts が Tumblr エクスポートから生成する (手編集しない)',
		`export const tumblrPosts: GalleryPost[] = ${JSON.stringify(posts, null, '\t')}`,
		'',
	].join('\n')

const main = async () => {
	const all: ExportPost[] = JSON.parse(readFileSync(resolve(DATA_DIR, 'posts.json'), 'utf-8'))
	const targets = all.filter((post) => post.tags.some((tag) => targetTags.has(tag.toLowerCase())))
	mkdirSync(IMAGE_DIR, { recursive: true })
	// 逐次処理: sharp を並列に大量起動するとメモリを食う (元画像が大きい)
	const posts: GalleryPost[] = []
	for (const post of targets) posts.push(await toGalleryPost(post))
	writeFileSync(OUT_PATH, generateDataFile(posts), 'utf-8')
	const imageCount = posts.reduce((sum, post) => sum + post.images.length, 0)
	console.log(`${posts.length} posts / ${imageCount} images (of ${all.length} posts) → ${OUT_PATH}`)
}

main().catch((error) => {
	console.error(error)
	process.exit(1)
})
