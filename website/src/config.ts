/**
 * ROAA website configuration — the single place to wire up real links.
 *
 * Everything here starts intentionally empty: no contact details, social
 * accounts, or form URLs have been provided yet, and none are invented.
 * Fill a value in and the Join section (and footer socials) update
 * automatically on the next build. Leave a value empty and its link is
 * not rendered at all — the site never shows a dead button.
 */
export interface SocialLink {
  label: string
  url: string
}

export const siteConfig = {
  /**
   * Recruitment / interest form URL (Google Form, Tally, etc.).
   * Example: 'https://forms.gle/xxxxxxxx'
   */
  recruitmentFormUrl: '',

  /**
   * Public contact email, if one exists.
   * Example: 'hello@roaa-community.org'
   * Used as a mailto fallback when no form URL is set.
   */
  contactEmail: '',

  /** Social profiles. Entries with an empty url are hidden. */
  socials: [
    { label: 'Instagram', url: '' },
    { label: 'LinkedIn', url: '' },
    { label: 'Facebook', url: '' },
    { label: 'X', url: '' },
  ] as SocialLink[],
}
