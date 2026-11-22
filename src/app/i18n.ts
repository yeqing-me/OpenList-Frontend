import * as i18n from "@solid-primitives/i18n"
import { dict as en } from "~/lang/en/entry"
export { i18n }

export type RawDictionary = typeof en
export type Dictionary = i18n.Flatten<RawDictionary>

const flattened = i18n.flatten(en)

export const dict = () => flattened
export const currentLang = () => "en"
