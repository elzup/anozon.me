import type { Product } from '../types'

export type CodeExample = {
	call: string
	result: string
	/** 出力を省略・要約したとき、あるいは実行ごとに変わるときの注記 */
	note?: string
}

// products.ts は Notion 同期で丸ごと再生成されるので、入出力例は packageName をキーに別で持つ。
// 1 件目がカードのサムネ、全件がモーダルに出る。出力は各パッケージを実際に実行して確かめた値
export const packageExamples: Record<string, CodeExample[]> = {
	rangeize: [
		{ call: 'rangeize([2, 3, 4, 7, 8])', result: '[{ start: 2, end: 4 }, { start: 7, end: 8 }]' },
		{
			call: 'rangeize([1, 2, 4, 10, 12], (l, r) => r - l <= 2)',
			result: '[{ start: 1, end: 4 }, { start: 10, end: 12 }]',
		},
	],
	'interval-scheduling': [
		{
			call: "scheduling([{ id: 'a', start: 1, end: 10 }, { id: 'b', start: 5, end: 15 }, { id: 'c', start: 10, end: 20 }])",
			result: "[['a', 'c'], ['b']]",
		},
	],
	zoomscape: [
		{ call: 'outscape([1, 5, 10, 30, 60], 480, 500, 10)', result: '{ visibles: [false, false, true, true, true] }' },
		{ call: 'outscape([1, 5, 10, 30, 60], 480, 2000, 10)', result: '{ visibles: [false, true, true, true, true] }' },
	],
	// gamod の代表 packageName は tic-tac-toe だが、例は局面が短く書けて意外性のある nim を見せる
	'@gamod/tic-tac-toe': [
		{ call: 'bestMove({ heaps: [3, 4, 5] })', result: '{ heap: 0, take: 2 }', note: 'nim' },
		{
			call: "bestMove({ heaps: [1, 5, 1], rule: 'misere' })",
			result: '{ heap: 1, take: 4 }',
			note: 'nim 逆形 (最後に取ると負け)',
		},
	],
	'tagset-parser': [
		{ call: "parse('A, B: x, y').items", result: "[{ pattern: 'A,B', bitmask: 3, values: ['x', 'y'] }]" },
	],
	'random-word-wikipedia': [
		{
			call: "await randomWordWikipedia('ja', 2)",
			result: "['ジョン・イサーク・ブリケ', '月は闇夜に隠るが如く']",
			note: '毎回ランダム',
		},
	],
	'@elzup/kit': [{ call: 'windowed([1, 2, 3, 4])', result: '[[1, 2], [2, 3], [3, 4]]' }],
	peeler: [
		{ call: "peeler('a(b)c')", result: "[text 'a', bracket '(' [text 'b'], text 'c']", note: '木構造を要約' },
	],
}

const packageKeyOf = (product: Product) => product.packageName ?? product.title

export const examplesOf = (product: Product): CodeExample[] =>
	product.kind === 'package' ? (packageExamples[packageKeyOf(product)] ?? []) : []

// README の図の方が伝わるパッケージは、カードのサムネを図のままにして例はモーダルだけに出す
const IMAGE_THUMB_PACKAGES = new Set(['rangeize', 'interval-scheduling', 'zoomscape'])

/** カードのサムネに出す例。図を優先するパッケージと例の無いパッケージは undefined */
export const cardExampleOf = (product: Product): CodeExample | undefined =>
	IMAGE_THUMB_PACKAGES.has(packageKeyOf(product)) ? undefined : examplesOf(product)[0]
