import siteSettings from '../schemas/siteSettings'
import home from '../schemas/home'
import about from '../schemas/about'
import project from '../schemas/project'
import experience from '../schemas/experience'
import education from '../schemas/education'
import {localizedString, localizedText, localizedPortableText, localizedStringArray} from '../schemas/objects/localized'

export const schema = {
  types: [siteSettings, home, about, project, experience, education, localizedString, localizedText, localizedPortableText, localizedStringArray],
}
