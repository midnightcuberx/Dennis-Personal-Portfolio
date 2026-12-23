import type { IconType } from 'react-icons'
import { RiNextjsFill, RiTailwindCssFill } from 'react-icons/ri'
import { AiOutlinePython } from 'react-icons/ai'
import { FaJava, FaHtml5 } from 'react-icons/fa'
import { SiTypescript, SiCplusplus } from 'react-icons/si'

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
  { name: 'Tailwind CSS', Icon: RiTailwindCssFill, desktop: [8, 62], mobile: [24, 7] },
  { name: 'Next.js', Icon: RiNextjsFill, desktop: [22, 22], mobile: [74, 20] },
  { name: 'Python', Icon: AiOutlinePython, desktop: [36, 60], mobile: [28, 34] },
  { name: 'Java', Icon: FaJava, desktop: [50, 18], mobile: [76, 48] },
  { name: 'C++', Icon: SiCplusplus, desktop: [64, 58], mobile: [26, 62] },
  { name: 'TypeScript', Icon: SiTypescript, desktop: [78, 20], mobile: [74, 76] },
  { name: 'HTML', Icon: FaHtml5, desktop: [92, 60], mobile: [30, 91] },
]

/** Delay between each star lighting up, in ms. */
export const STAR_STAGGER = 260
