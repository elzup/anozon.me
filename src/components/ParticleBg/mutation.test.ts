import { describe, expect, it } from 'vitest'
import { mutateRow, pickMutationType } from './mutation'

const MATRIX = [
	[0.1, 0.2, 0.3],
	[0.4, 0.5, 0.6],
	[0.7, 0.8, 0.9],
]

describe('mutateRow', () => {
	it('選んだ種の行だけを -1..1 の新しい値に置き換える', () => {
		const next = mutateRow(MATRIX, 1, () => 0)
		expect(next[1]).toEqual([-1, -1, -1])
		expect(next[0]).toEqual(MATRIX[0])
		expect(next[2]).toEqual(MATRIX[2])
	})

	it('元の行列は変えない', () => {
		const before = MATRIX.map((row) => [...row])
		mutateRow(MATRIX, 0)
		expect(MATRIX).toEqual(before)
	})
})

describe('pickMutationType', () => {
	it('0..typeCount-1 の範囲に収まる', () => {
		expect(pickMutationType(7, () => 0)).toBe(0)
		expect(pickMutationType(7, () => 0.999999)).toBe(6)
	})
})
