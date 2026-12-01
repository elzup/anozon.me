import { describe, expect, it } from 'vitest'
import type { Product } from '../../types'
import { renderFragment } from '../../test/render'
import { variantUrl } from '../../lib/responsiveImage'
import ProductCard from './index.astro'

const baseProduct: Product = {
	title: 'Sample',
	url: 'https://example.com/',
	urlLive: true,
	description: 'sample description',
	filename: 'sample.png',
	tags: ['React'],
	size: 'M',
	hasImage: true,
}

const render = (overrides: Partial<Product> = {}) =>
	renderFragment(ProductCard, { product: { ...baseProduct, ...overrides } })

const linkTitles = (el: Element) =>
	[...el.querySelectorAll('.link-icons .ext-link')].map((a) => a.getAttribute('title'))

describe('ProductCard 基本描画', () => {
	it('タイトルと説明を出す', async () => {
		const el = await render()

		expect(el.querySelector('h4')?.textContent).toBe('Sample')
		expect(el.querySelector('.info p')?.textContent).toBe('sample description')
	})

	it('size と kind を data 属性に出す (kind 未指定は app)', async () => {
		const el = await render({ size: 'L' })
		const wrapper = el.querySelector('.card-wrapper')

		expect(wrapper?.getAttribute('data-size')).toBe('L')
		expect(wrapper?.getAttribute('data-kind')).toBe('app')
	})
})

describe('ProductCard メディア分岐', () => {
	it('画像ありは 16:10 の img を出す', async () => {
		const el = await render({ imageFit: 'contain' })
		const media = el.querySelector('.media')

		expect(media?.classList.contains('fit-contain')).toBe(true)
		expect(media?.querySelector('img')?.getAttribute('src')).toBe(variantUrl('/static/sample.png', 480))
		expect(media?.querySelector('img')?.getAttribute('srcset')).toContain(`${variantUrl('/static/sample.png', 960)} 960w`)
	})

	it('画像なし・アイコンありはアイコン中央表示になる', async () => {
		const el = await render({ hasImage: false, iconFilename: 'icon.png' })

		expect(el.querySelector('.media.icon-only')).not.toBeNull()
		expect(el.querySelector('.icon-center')?.getAttribute('src')).toBe(variantUrl('/static/icon.png', 480))
	})

	it('画像もアイコンも無ければタイトル入り placeholder になる', async () => {
		const el = await render({ hasImage: false })
		const placeholder = el.querySelector('.media.placeholder')

		expect(placeholder?.querySelector('span')?.textContent).toBe('Sample')
		expect(el.querySelector('img')).toBeNull()
	})

	it('placeholder の色はタイトルから決まる (同タイトルなら同色・別タイトルなら別色)', async () => {
		const style = async (title: string) =>
			(await render({ hasImage: false, title }))
				.querySelector('.media.placeholder')
				?.getAttribute('style')

		expect(await style('Sample')).toBe(await style('Sample'))
		expect(await style('Sample')).not.toBe(await style('Another'))
	})

	it('package は npm インストールコマンドを出す (packageName 未指定はタイトル)', async () => {
		const el = await render({ kind: 'package', hasImage: false })

		expect(el.querySelector('.pkg-badge')?.textContent).toBe('npm')
		expect(el.querySelector('.pkg-cmd')?.textContent).toContain('npm i Sample')
	})

	it('package で packageName があればそちらを使う', async () => {
		const el = await render({ kind: 'package', hasImage: false, packageName: '@elzup/kit' })

		expect(el.querySelector('.pkg-cmd')?.textContent).toContain('npm i @elzup/kit')
	})

	it('vscode-extension は code --install-extension を出す', async () => {
		const el = await render({ kind: 'vscode-extension', extensionId: 'elzup.maai-cursor' })

		expect(el.querySelector('.vscode-cmd')?.textContent).toContain(
			'code --install-extension elzup.maai-cursor'
		)
	})
})

describe('ProductCard 主リンクの優先順位', () => {
	const href = async (overrides: Partial<Product>) =>
		(await render(overrides)).querySelector('.card-link')?.getAttribute('href')

	const allLinks = {
		npmUrl: 'https://npm/x',
		marketplaceUrl: 'https://marketplace/x',
		githubUrl: 'https://github.com/x',
	}

	it('公開中の web URL が最優先', async () => {
		expect(await href(allLinks)).toBe('https://example.com/')
	})

	it('web が未公開なら npm', async () => {
		expect(await href({ ...allLinks, urlLive: false })).toBe('https://npm/x')
	})

	it('npm が無ければ marketplace', async () => {
		expect(await href({ ...allLinks, urlLive: false, npmUrl: undefined })).toBe(
			'https://marketplace/x'
		)
	})

	it('marketplace も無ければ GitHub', async () => {
		expect(
			await href({ ...allLinks, urlLive: false, npmUrl: undefined, marketplaceUrl: undefined })
		).toBe('https://github.com/x')
	})

	it('リンクが 1 つも無くても # のカードとして出す (クリックでモーダルを開く)', async () => {
		const el = await render({ urlLive: false })

		expect(el.querySelector('.card-link')?.getAttribute('href')).toBe('#')
	})
})

describe('ProductCard 外部リンクアイコン', () => {
	it('持っているリンクだけを npm → Web → Marketplace → GitHub の順で出す', async () => {
		const el = await render({
			npmUrl: 'https://npm/x',
			marketplaceUrl: 'https://marketplace/x',
			githubUrl: 'https://github.com/x',
		})

		expect(linkTitles(el)).toEqual(['npm', 'Web', 'VS Code Marketplace', 'GitHub'])
	})

	it('未公開の web URL はアイコンに出さない', async () => {
		const el = await render({ urlLive: false, githubUrl: 'https://github.com/x' })

		expect(linkTitles(el)).toEqual(['GitHub'])
	})

	it('外部リンクは新規タブ + noopener で開く', async () => {
		const el = await render({ githubUrl: 'https://github.com/x' })

		for (const a of el.querySelectorAll('.link-icons .ext-link')) {
			expect(a.getAttribute('target')).toBe('_blank')
			expect(a.getAttribute('rel')).toBe('noopener noreferrer')
		}
	})

	it('アイコンリンクにタイトル付きの aria-label を付ける', async () => {
		const el = await render({ githubUrl: 'https://github.com/x' })

		expect(el.querySelector('.link-icons [title="GitHub"]')?.getAttribute('aria-label')).toBe(
			'Sample on GitHub'
		)
		expect(el.querySelector('.link-icons [title="Web"]')?.getAttribute('aria-label')).toBe(
			'Sample website'
		)
	})
})

describe('ProductCard 詳細モーダル', () => {
	it('カードと対になる dialog を出し、data-pm-target で結ぶ', async () => {
		const el = await render()
		const target = el.querySelector('.card-wrapper')?.getAttribute('data-pm-target')

		expect(target).toBe('pm-sample')
		expect(el.querySelector(`dialog#${target}`)).not.toBeNull()
	})

	it('モーダルにタイトル・説明・持っているリンクを出す', async () => {
		const el = await render({ githubUrl: 'https://github.com/x' })
		const dialog = el.querySelector('dialog')

		expect(dialog?.querySelector('h3')?.textContent).toBe('Sample')
		expect(dialog?.querySelector('.pm-desc')?.textContent).toBe('sample description')
		expect([...(dialog?.querySelectorAll('.pm-link') ?? [])].map((a) => a.getAttribute('href'))).toEqual([
			'https://example.com/',
			'https://github.com/x',
		])
	})

	it('画像が 1 枚なら送りボタンを出さない', async () => {
		const el = await render()

		expect(el.querySelectorAll('dialog [data-pm-slide]')).toHaveLength(1)
		expect(el.querySelector('dialog [data-pm-next]')).toBeNull()
	})

	it('画像の無い作品はカードと同じ媒体をヒーローに出す', async () => {
		const el = await render({ hasImage: false })

		expect(el.querySelector('dialog .pm-hero .media.placeholder')).not.toBeNull()
	})
})

describe('ProductCard ooparts 属性', () => {
	it('ooparts: true の作品だけ data-ooparts を付ける', async () => {
		const attr = async (ooparts?: boolean) =>
			(await render({ ooparts })).querySelector('.card-wrapper')?.getAttribute('data-ooparts')

		expect(await attr(true)).toBe('true')
		expect(await attr(undefined)).toBeNull()
	})
})

describe('ProductCard モーダルの画像なしパッケージ', () => {
	it('画像の無い package はカードの媒体ではなく端末パネルとコピーボタンを出す', async () => {
		const el = await render({ kind: 'package', hasImage: false, packageName: 'tagset-parser' })
		const dialog = el.querySelector('dialog')

		expect(dialog?.querySelector('.pm-hero')).toBeNull()
		expect(dialog?.querySelector('.pm-term code')?.textContent).toContain('npm i tagset-parser')
		expect(dialog?.querySelector('[data-pm-copy]')?.getAttribute('data-pm-copy')).toBe('npm i tagset-parser')
	})
})

describe('ProductCard package の入出力例', () => {
	it('入出力例のある package はサムネに README 画像ではなく 1 件目の例を出す', async () => {
		const el = await render({ kind: 'package', hasImage: true, filename: 'gamod.png', packageName: '@gamod/tic-tac-toe' })
		const card = el.querySelector('.card')

		expect(card?.querySelector('.pkg-frame')).toBeNull()
		expect(card?.querySelector('.io-call')?.textContent).toBe('bestMove({ heaps: [3, 4, 5] })')
		expect(card?.querySelector('.io-result')?.textContent).toBe('{ heap: 0, take: 2 }')
	})

	it('図を優先する package (rangeize 等) はサムネを README 図のままにし、例はモーダルだけに出す', async () => {
		const el = await render({ kind: 'package', hasImage: true, filename: 'rangeize.svg', packageName: 'rangeize' })

		expect(el.querySelector('.card .pkg-frame img')).not.toBeNull()
		expect(el.querySelector('.card .io')).toBeNull()
		expect(el.querySelectorAll('dialog .pm-examples .io')).toHaveLength(2)
	})

	it('モーダルの説明欄には全件の例を出す', async () => {
		const el = await render({ kind: 'package', hasImage: false, packageName: 'rangeize' })

		expect(el.querySelectorAll('dialog .pm-examples .io')).toHaveLength(2)
	})

	it('例の無い package は従来どおり README 画像を出す', async () => {
		const el = await render({ kind: 'package', hasImage: true, filename: 'x.png', packageName: 'particle-life-bg' })

		expect(el.querySelector('.card .pkg-frame img')).not.toBeNull()
		expect(el.querySelector('dialog .pm-examples')).toBeNull()
	})
})

describe('ProductModal の詳細説明', () => {
	it('detail を改行ごとの段落で出す (空行は捨てる)', async () => {
		const el = await render({ detail: '1 行目\n\n2 行目\n3 行目' })

		expect([...el.querySelectorAll('dialog .pm-detail p')].map((p) => p.textContent)).toEqual([
			'1 行目',
			'2 行目',
			'3 行目',
		])
	})

	it('detail が無ければ欄ごと出さない', async () => {
		const el = await render()

		expect(el.querySelector('dialog .pm-detail')).toBeNull()
	})
})

describe('S サイズの package カード', () => {
	it('入出力例を 2 行の compact 表示にし、npm i の行を出さない', async () => {
		const el = await render({ kind: 'package', size: 'S', hasImage: false, packageName: 'tagset-parser' })
		const media = el.querySelector('.card .pkg-media-io')

		expect(media?.classList.contains('is-compact')).toBe(true)
		expect(media?.querySelectorAll('.io.is-compact .io-line')).toHaveLength(2)
		expect(media?.querySelector('.pkg-cmd')).toBeNull()
	})

	it('M サイズは従来どおり npm i の行を出す', async () => {
		const el = await render({ kind: 'package', size: 'M', hasImage: true, filename: 'gamod.png', packageName: '@gamod/tic-tac-toe' })

		expect(el.querySelector('.card .pkg-media-io.is-compact')).toBeNull()
		expect(el.querySelector('.card .pkg-media-io .pkg-cmd')?.textContent).toContain('npm i @gamod/tic-tac-toe')
	})
})
