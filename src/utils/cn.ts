/** Joins class names, skipping anything falsy: cn('a', isOn && 'b') */
export const cn = (...names: Array<string | false | null | undefined>): string =>
	names.filter(Boolean).join(' ')
