import type { Category, HobbyImage } from '../types'

export { products } from './products'

export const categories: Category[] = [
	{
		name: 'ゲーム',
		hobbies: [
			{
				name: 'Minecraft',
				notes: [
					{ text: '@elzup' },
					{ text: '建築勢' },
					{
						href: 'https://anozon10.tumblr.com/tagged/minecraft',
						text: '作品',
					},
				],
			},
			{
				name: 'Splatoon3',
				notes: [
					{ text: '持ち武器: エクスプロッシャー, もみじ, わかば' },
					{ text: 'XP2650' },
				],
			},
			{
				name: 'Splatoon2',
				notes: [
					{ text: '持ち武器: N-ZAP95, H3Dリールガン, ジェッカス' },
					{ text: '全ルールX2500~X2553,最終王冠' },
					{
						href: 'https://anozon10.tumblr.com/tagged/splatoon2',
						text: '思い出',
					},
				],
			},
			{
				name: 'VRChat',
				notes: [
					{
						href: 'https://vrchat.net/home/user/usr_806a199f-824d-44ae-9bd2-d77d41862efb',
						text: 'anozon',
					},
				],
			},
			{ name: 'Dyson Sphere Program' },
			{ name: 'ネクロダンサー' },
			{ name: 'factorio' },
			{
				name: '---',
				notes: [
					{
						href: 'https://anozon10.tumblr.com/tagged/game',
						text: 'その他実績',
					},
				],
			},
		],
	},
	{
		name: 'パズル・ボドゲ',
		hobbies: [
			{
				name: 'ルービックキューブ',
				notes: [
					{
						href: "http://elzup.tumblr.com/tagged/rubick's%20cube",
						text: 'パターンキューブ作品',
					},
				],
			},
			{
				name: 'パズルゲーム',
				notes: [
					{
						href: 'https://anozon10.tumblr.com/tagged/puzzle',
						text: 'プレイしたゲーム',
					},
				],
			},
			{
				name: 'ペンシルパズル',
				notes: [{ text: 'スリザーリンク好き' }, { text: 'ニコリのパズル' }],
			},
			{ name: 'オセロ' },
			{
				name: '将棋',
				notes: [
					{
						href: 'https://shogiwars.heroz.jp/users/elzup',
						text: '将棋ウォーズ',
					},
				],
			},
		],
	},
	{
		name: 'アニメ',
		hobbies: [
			{ name: 'コードギアス' },
			{ name: '進撃の巨人' },
			{ name: '亜人' },
			{ name: 'キノの旅' },
			{ name: 'それでも町は廻っている' },
			{ name: 'サイバーパンク エッジランナーズ' },
			{ name: '86-エイティシックス-' },
			{
				name: 'Annict',
				notes: [
					{
						href: 'https://annict.com/@elzup/collections/1039',
						text: '超好きなアニメ',
					},
					{
						href: 'https://annict.jp/@elzup/watched',
						text: '見たアニメ',
					},
					{
						href: 'https://anozon10.tumblr.com/tagged/yome',
						text: '嫁',
					},
				],
			},
		],
	},
	{
		name: 'コード',
		hobbies: [
			{ name: 'JavaScript' },
			{ name: 'Vim' },
			{ name: '競プロ' },
			{ name: 'CTF' },
			{ name: 'Hash' },
			{
				name: 'メモリースポーツ',
				notes: [{ text: '種目: トランプ, 数列, バイナリ, 円周率' }],
			},
			{
				name: '---',
				notes: [
					{
						href: 'https://github.com/elzup/DesktopStickers',
						text: '好きな技術',
					},
					{
						href: 'https://github.com/elzup/dotfiles',
						text: 'dotfiles',
					},
				],
			},
		],
	},
]

export const hobbyImages: HobbyImage[] = [
	{
		title: '文京認定会 2026',
		caption: 'メモリースポーツ + キューブ',
		// 証書: スピードキュービング四段・円周率記憶 100 桁 3 位・曜日計算 3 位・トランプ記憶 5 級
		href: 'https://note.com/anozon/n/n76910e229ec4',
		src: '/static/certificates-2026.webp',
	},
	{
		title: 'Hill Home',
		caption: 'Minecraft 建築',
		href: 'https://anozon10.tumblr.com/tagged/minecraft',
		src: 'https://78.media.tumblr.com/96beaf0b70a8c3243b330258e1c2234a/tumblr_mju3wk5R9M1s8i4rbo1_400.png',
	},
	{
		title: 'Underground Church',
		caption: 'Minecraft 建築',
		href: 'https://anozon10.tumblr.com/tagged/minecraft',
		src: 'https://78.media.tumblr.com/9001a99623807ab9256c74a0ceeb0e02/tumblr_mju3qz2Qh41s8i4rbo4_400.png',
	},
	{
		title: 'N-ZAP 金旗',
		caption: 'Splatoon2',
		href: 'https://anozon10.tumblr.com/post/177571882212/n-zap-%E9%87%91%E6%97%97',
		src: 'https://78.media.tumblr.com/ab2ed8a26b0dbdd22e0ee433676c1c1b/tumblr_peayivCR3W1xe6l2po2_r1_400.jpg',
	},
	{
		title: 'Splatoon3 戦績',
		caption: '最高 XP 2677.9 / ベストナイン 5452 位',
		href: '/static/splatoon3-records.webp',
		src: '/static/splatoon3-records.webp',
	},
	{
		title: 'Screw Cube',
		caption: 'ルービックキューブ',
		href: 'http://elzup.tumblr.com/post/94061387089/screw-cube',
		src: 'https://78.media.tumblr.com/a762d2eb61576016d07652950699ed06/tumblr_n9xs891xSC1ttrer8o1_640.jpg',
	},
]
