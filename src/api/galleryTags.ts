import type { GalleryPost } from '../types'

export type GalleryTag = {
	/** URL の /gallery/<slug> */
	slug: string
	/** Notion の Tags に入っている元の Tumblr タグ */
	tumblrTag: string
	title: string
}

export const galleryTags: GalleryTag[] = [
	{ slug: 'minecraft', tumblrTag: 'minecraft', title: 'Minecraft 建築' },
	{ slug: 'splatoon2', tumblrTag: 'splatoon2', title: 'Splatoon2 の思い出' },
	{ slug: 'game', tumblrTag: 'game', title: 'ゲーム実績' },
	{ slug: 'rubiks-cube', tumblrTag: "rubick's cube", title: 'パターンキューブ作品' },
]

const normalizeTag = (tag: string) => tag.trim().toLowerCase()

/** タグ一致 (大文字小文字無視) かつ画像を持つ投稿を新しい順に返す */
export const postsForTag = (posts: GalleryPost[], tag: GalleryTag): GalleryPost[] =>
	posts
		.filter((p) => p.images.length > 0)
		.filter((p) => p.tags.some((t) => normalizeTag(t) === normalizeTag(tag.tumblrTag)))
		.toSorted((a, b) => b.date.localeCompare(a.date))
