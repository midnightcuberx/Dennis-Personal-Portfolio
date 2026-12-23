import type { IconType } from 'react-icons'
import { RiNextjsFill, RiTailwindCssFill } from 'react-icons/ri'
import { AiOutlinePython } from 'react-icons/ai'
import { FaJava, FaHtml5 } from 'react-icons/fa'
import { SiTypescript } from 'react-icons/si'

/** [x, y] as a percentage of the constellation box */
export type StarPoint = [number, number]

export interface Skill {
  name: string
  Icon: IconType
  /** Position in the wide (desktop) layout */
  desktop: StarPoint
  /** Position in the tall (mobile) layout */
  mobile: StarPoint
}

/** Listed in the order the constellation lines connect them. */
export const skills: Skill[] = [
  { name: 'Tailwind CSS', Icon: RiTailwindCssFill, desktop: [10, 62], mobile: [24, 8] },
  { name: 'Next.js', Icon: RiNextjsFill, desktop: [27, 22], mobile: [74, 22] },
  { name: 'Python', Icon: AiOutlinePython, desktop: [44, 58], mobile: [30, 40] },
  { name: 'Java', Icon: FaJava, desktop: [60, 18], mobile: [76, 56] },
  { name: 'TypeScript', Icon: SiTypescript, desktop: [76, 55], mobile: [26, 72] },
  { name: 'HTML', Icon: FaHtml5, desktop: [91, 24], mobile: [72, 90] },
]

/** Delay between each star lighting up, in ms. */
export const STAR_STAGGER = 260
