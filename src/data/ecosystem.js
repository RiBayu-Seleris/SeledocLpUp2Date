import selicaLogo from '../assets/products/selica.svg'
import selfitLogo from '../assets/products/selfit.svg'
import seloraLogo from '../assets/products/selora.svg'
import seledocLogo from '../assets/brand/seledoc-logo.webp'

export const PRODUCT_ORDER = ['seledoc', 'selica', 'selora', 'selfit']
export const SATELLITES = ['selica', 'selora', 'selfit']

export const PRODUCTS = {
  seledoc: {
    key: 'seledoc',
    name: 'SELEDOC',
    color: '#0a54ab',
    glow: '#16b9e2',
    logo: seledocLogo,
    logoRatio: 546 / 120,
    texture: 'textures/seledoc-logo.webp',
    textureRatio: 546 / 120,
    url: null,
  },
  selica: {
    key: 'selica',
    name: 'Selica',
    color: '#12a386',
    glow: '#3ad6b4',
    logo: selicaLogo,
    logoRatio: 745 / 262,
    texture: 'textures/selica.webp',
    textureRatio: 900 / 316,
    url: 'https://seleriscare.ai/',
  },
  selora: {
    key: 'selora',
    name: 'Selora',
    color: '#a945b8',
    glow: '#d58be0',
    logo: seloraLogo,
    logoRatio: 174.1 / 51.5,
    texture: 'textures/selora.webp',
    textureRatio: 900 / 261,
    url: 'https://lp-selora.seleris.ai/',
  },
  selfit: {
    key: 'selfit',
    name: 'SelFit+',
    color: '#1297cf',
    glow: '#5cc8f0',
    logo: selfitLogo,
    logoRatio: 164 / 50,
    texture: 'textures/selfit.webp',
    textureRatio: 764 / 234,
    url: 'https://lp-selfit.seleris.ai/',
  },
}
