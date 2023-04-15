/***
 * 国际化函数
 * 根据文本返回对应的“t对象文本”
 * @parasm
 * te函数用于检查是否存在该翻译文本的翻译
 * t函数用于翻译文本
 * ****/
import { useI18n } from 'vue-i18n'

export function translateLang(text: any) {
  const { t, te } = useI18n()
  if (te(`langI18n.${text}`)) return t(`langI18n.${text}`)
  return text
}
