import type { enMessages } from './en'

/** Reading direction of a locale. */
export type Direction = 'ltr' | 'rtl'

/** Every built-in string, nested by component. Shape of the English catalog. */
export type Messages = typeof enMessages

/**
 * A message with one form per plural category of the locale (`Intl.PluralRules`), picked by the `count` param.
 * Every form contains `{count}`. `other` is required; a missing category falls back to it.
 *
 * @example { one: '{count} result', other: '{count} results' }
 */
export type PluralMessage = Partial<Record<Intl.LDMLPluralRule, string>> & { other: string }

type LeafPath<T> = {
  [K in keyof T & string]: T[K] extends string | PluralMessage ? K : `${K}.${LeafPath<T[K]>}`
}[keyof T & string]

/** The dotted key of a built-in string, e.g. `'modal.close'`. */
export type MessageKey = LeafPath<Messages>

/**
 * Makes every nested key optional: a locale may translate any subset of `Messages`. A plural key takes a
 * plural object with the locale's own categories, or one string.
 */
export type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends string
    ? string
    : T[K] extends PluralMessage
      ? PluralMessage | string
      : DeepPartial<T[K]>
}

/** A translation catalog for the built-in strings, passed to `App` `locale`. */
export type Locale<M = DeepPartial<Messages>> = {
  /** The language's display name, e.g. `'English'`. */
  name: string
  /** The BCP 47 code used for `Intl` formatting (dates, numbers, calendars), e.g. `'en'`. */
  code: string
  /** The reading direction, applied to every directional primitive unless `App` `dir` is set. */
  dir: Direction
  /** The translated strings, nested by component. Missing keys fall back to English one by one. */
  messages: M
}

/** Options of `defineLocale()`. */
export type DefineLocaleOptions<M> = {
  /** The language's display name. */
  name: string
  /** The BCP 47 code used for `Intl` formatting. */
  code: string
  /**
   * The reading direction.
   * @defaultValue 'ltr'
   */
  dir?: Direction
  /** The translated strings, nested by component. */
  messages: M
}

/** Builds a `Locale` for `App` `locale`. Strings may contain `{param}` placeholders, filled in at render. */
export const defineLocale = <M extends DeepPartial<Messages> = DeepPartial<Messages>>(
  options: DefineLocaleOptions<M>,
): Locale<M> => ({
  ...options,
  dir: options.dir ?? 'ltr',
})
