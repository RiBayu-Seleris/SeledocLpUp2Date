import selicaLogo from '../assets/products/selica.svg'
import selfitLogo from '../assets/products/selfit.svg'
import seloraLogo from '../assets/products/selora.svg'

export const APPS = ['selica', 'selora', 'selfit']

export const PRODUCTS = {
  selica: {
    name: 'Selica',
    color: '#12a386',
    tint: '#9fe3d2',
    logo: selicaLogo,
    logoRatio: 745 / 262,
    logoWeight: 1.26,
    url: 'https://seleriscare.ai/',
  },
  selora: {
    name: 'Selora',
    color: '#a945b8',
    tint: '#e3b9ec',
    logo: seloraLogo,
    logoRatio: 174.1 / 51.5,
    logoWeight: 1,
    url: 'https://lp-selora.seleris.ai/',
  },
  selfit: {
    name: 'SelFit+',
    color: '#1297cf',
    tint: '#a6dcf5',
    logo: selfitLogo,
    logoRatio: 164 / 50,
    logoWeight: 1.04,
    url: 'https://lp-selfit.seleris.ai/',
  },
}
