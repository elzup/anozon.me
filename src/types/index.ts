export type ProductSize = 'XS' | 'S' | 'M' | 'L'

export type ImageFit = 'cover' | 'contain'

export type ProductKind = 'app' | 'package' | 'vscode-extension'

export type Product = {
	title: string
	url: string
	urlLive: boolean
	githubUrl?: string
	description: string
	/** モーダルに出す 3 行程度の詳しい説明 (Notion の Detail。改行で段落を分ける) */
	detail?: string
	filename: string
	iconFilename?: string
	tags: string[]
	size: ProductSize
	hasImage: boolean
	imageFit?: ImageFit
	/** 'package' はターミナル風の特殊カードで表示する (npm module / CLI) */
	kind?: ProductKind
	npmUrl?: string
	marketplaceUrl?: string
	/** install コマンド表示・npm 系カードで使う実パッケージ名 */
	packageName?: string
	/** VS Code Marketplace の extension ID */
	extensionId?: string
	/** true の作品は Works 一覧に表示しない (データは残す非公開扱い) */
	hidden?: boolean
	/** ooparts 系の作品か (正本は Notion の checkbox「ooparts」) */
	ooparts?: boolean
}

export type HobbyNote = {
	href?: string
	text: string
}

export type Hobby = {
	name: string
	notes?: HobbyNote[]
}

export type Category = {
	name: string
	hobbies: Hobby[]
}

export type HobbyImage = {
	src: string
	href: string
	/** カード下部の題名 */
	title: string
	/** 題名の下の小さい補足 (ジャンルなど) */
	caption?: string
}

export type GalleryPost = {
	/** Tumblr の投稿 ID。画像ファイル名の prefix にも使う */
	id: string
	title: string
	blog: string
	tags: string[]
	/** ISO-8601 */
	date: string
	originalUrl: string
	/** /static/tumblr/ 配下の画像 URL (script/loadTumblrPosts.ts が DL) */
	images: string[]
}
