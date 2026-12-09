export const SITE_CONFIG = {
  contact: {
    partnershipUrl: null,
    partnershipEmail: null,
  },
}

export function partnershipHref() {
  const { partnershipUrl, partnershipEmail } = SITE_CONFIG.contact
  if (partnershipUrl) {
    try {
      const url = new URL(partnershipUrl)
      if (url.protocol === 'https:') return url.href
    } catch {
      // Fall back to the configured email or the partnership status on the page.
    }
  }
  if (partnershipEmail) return `mailto:${partnershipEmail}`
  return null
}
