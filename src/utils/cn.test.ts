import { expect, it } from 'vitest'
import { cn } from './cn'

it('joins names and skips falsy ones', () => {
	expect(cn('a', false, 'b', null, undefined, 'c')).toBe('a b c')
})
