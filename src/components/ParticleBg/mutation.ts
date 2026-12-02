// 引力行列の突然変異。1 種だけを選び、その種が他の種へ引かれる強さ (行列の 1 行) を引き直す。
// shuffle() で全体を作り直すと群れが一斉に崩れるが、1 行だけなら他の種の群れを保ったまま 1 種の振る舞いだけが変わる

type Matrix = readonly (readonly number[])[]

// particle-life-bg の randomMatrix と同じ -1..1
const randomWeight = (random: () => number): number => random() * 2 - 1

/** type 番目の行だけを新しい乱数で置き換えた行列を返す (元の行列は変えない) */
export const mutateRow = (matrix: Matrix, type: number, random: () => number = Math.random): number[][] =>
	matrix.map((row, i) => (i === type ? row.map(() => randomWeight(random)) : [...row]))

/** 突然変異させる種を 1 つ選ぶ */
export const pickMutationType = (typeCount: number, random: () => number = Math.random): number =>
	Math.min(typeCount - 1, Math.floor(random() * typeCount))
