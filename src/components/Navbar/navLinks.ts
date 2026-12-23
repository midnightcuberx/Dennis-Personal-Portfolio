export interface NavLink {
  href: string
  text: string
}

/** Site-wide navigation. Absolute hashes so they work from any page. */
export const navLinks: NavLink[] = [
  { href: '/#experience', text: 'Journey' },
  { href: '/#skills', text: 'Skills' },
  { href: '/#projects', text: 'Projects' },
  { href: '/#contact', text: 'Contact' },
]
