import { describe, expect, it } from 'vitest'
import type { GalleryPost } from '../types'
import { galleryTags, postsForTag } from './galleryTags'

const post = (overrides: Partial<GalleryPost>): GalleryPost => ({
	id: '1',
	title: 't',
	blog: 'anozon10',
	tags: [],
	date: '2018-01-01',
	originalUrl: 'https://anozon10.tumblr.com/post/1',
	images: ['1-0.png'],
	...overrides,
})

const rubik = galleryTags.find((t) => t.slug === 'rubiks-cube')!
const minecraft = galleryTags.find((t) => t.slug === 'minecraft')!

describe('postsForTag', () => {
	it('タグを大文字小文字無視で一致させる', () => {
		const posts = [post({ id: 'a', tags: ["Rubick's Cube"] }), post({ id: 'b', tags: ['minecraft'] })]

		expect(postsForTag(posts, rubik).map((p) => p.id)).toEqual(['a'])
	})

	it('画像の無い投稿は除外する', () => {
		const posts = [post({ id: 'a', tags: ['minecraft'], images: [] })]

		expect(postsForTag(posts, minecraft)).toEqual([])
	})

	it('新しい順に並べる', () => {
		const posts = [
			post({ id: 'old', tags: ['minecraft'], date: '2013-04-01' }),
			post({ id: 'new', tags: ['minecraft'], date: '2018-08-30' }),
		]

		expect(postsForTag(posts, minecraft).map((p) => p.id)).toEqual(['new', 'old'])
	})
})
