import type { ComputedRef, InjectionKey } from 'vue'
import { computed, inject } from 'vue'

import type { Direction, Locale, MessageKey, PluralMessage } from '@/locale/defineLocale'
import { en } from '@/locale/en'

/** Fills `{param}` placeholders; unknown params stay as written. */
export type TranslateParams = Record<string, string | number>

/** Resolves a message key (`'modal.close'`) to the active locale's string. */
export type Translate = (path: MessageKey, params?: TranslateParams) => string

/** Injection key of the `Locale` provided by `App` `locale`. */
export const localeKey: InjectionKey<ComputedRef<Locale | undefined>> = Symbol('hareui-locale')

type Message = string | PluralMessage

export const isPluralMessage = (value: unknown): value is PluralMessage =>
  typeof value === 'object' && value !== null && typeof Reflect.get(value, 'other') === 'string'

const lookup = (messages: unknown, path: string): Message | undefined => {
  const value = path
    .split('.')
    .reduce<unknown>(
      (node, key) =>
        node && typeof node === 'object' ? (node as Record<string, unknown>)[key] : undefined,
      messages,
    )

  return typeof value === 'string' || isPluralMessage(value) ? value : undefined
}

const pluralRulesByCode = new Map<string, Intl.PluralRules>()

const getPluralRules = (code: string) => {
  const cached = pluralRulesByCode.get(code)
  if (cached) return cached

  const rules = new Intl.PluralRules(code)
  pluralRulesByCode.set(code, rules)

  return rules
}

const resolveForm = (message: Message, { code, count }: { code: string; count: unknown }) => {
  if (typeof message === 'string') return message
  if (typeof count !== 'number') return message.other

  return message[getPluralRules(code).select(count)] ?? message.other
}

/**
 * The built-in strings of the nearest `App` locale. `t(key, params)` reads `messages.<key>`, falls back to
 * English per key, then to the key itself.
 */
export const useLocale = () => {
  const provided = inject(localeKey, undefined)
  const locale = computed<Locale>(() => provided?.value ?? en)

  const t: Translate = (path, params) => {
    const own = lookup(locale.value.messages, path)
    const code = own === undefined ? en.code : locale.value.code
    const message = resolveForm(own ?? lookup(en.messages, path) ?? path, {
      code,
      count: params?.count,
    })

    return message.replace(/\{(\w+)\}/g, (match, key: string) =>
      params?.[key] === undefined ? match : String(params[key]),
    )
  }

  return {
    locale,
    t,
    code: computed(() => locale.value.code),
    dir: computed<Direction>(() => locale.value.dir),
  }
}
