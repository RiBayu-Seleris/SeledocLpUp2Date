import { useContent } from '../../data/content'
import { LANGUAGES, setLang, useLang } from '../../i18n/lang'
import { Icon } from '../ui/Icon'

export function LanguageSwitch() {
  const lang = useLang()
  const { ui } = useContent()

  return (
    <label className="language-switch">
      <Icon name="globe" size={16} />
      <select aria-label={ui.changeLanguage} value={lang} onChange={(event) => setLang(event.target.value)}>
        {LANGUAGES.map(({ code, short, label }) => (
          <option key={code} value={code} lang={code} aria-label={`${short} — ${label}`}>{short}</option>
        ))}
      </select>
      <Icon name="chevronDown" size={12} />
    </label>
  )
}
