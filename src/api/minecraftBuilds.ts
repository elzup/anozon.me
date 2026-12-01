import type { GalleryPost } from '../types'

// Tumblr に上げていない Minecraft 建築 (2023-03 のワールド)。画像は public/static/minecraft/ に置いた手持ちのスクショ。
// originalUrl が無いのでギャラリーでは画像そのものへリンクする
const build = (id: string, title: string, images: string[]): GalleryPost => ({
	id,
	title,
	blog: 'local',
	tags: ['minecraft'],
	date: '2023-03-24',
	originalUrl: '',
	images: images.map((name) => `/static/minecraft/${name}.webp`),
})

export const minecraftBuilds: GalleryPost[] = [
	build('w-lab', 'W研究所', ['w-lab-1', 'w-lab-2']),
	build('sky-craft', '天空の匠', ['sky-craft-1', 'sky-craft-2']),
	build('canyon-path', '大渓谷通路', ['canyon-path-1', 'canyon-path-2']),
]
