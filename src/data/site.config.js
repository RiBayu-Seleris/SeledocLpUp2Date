export const SITE_CONFIG = {
  contact: {
    partnershipUrl: null,
    partnershipEmail: null,
  },
}

export function partnershipHref() {
  const { partnershipUrl, partnershipEmail } = SITE_CONFIG.contact
  if (partnershipUrl) return partnershipUrl
  if (partnershipEmail) return `mailto:${partnershipEmail}`
  return null
}
