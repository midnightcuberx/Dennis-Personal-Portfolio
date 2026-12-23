'use client'

import React from 'react'
import SkyGradient from './SkyGradient'
import SkyCanvas from './SkyCanvas'
import { createStarScene } from './scenes/starScene'
import { createCometScene } from './scenes/cometScene'
import { createShootingStarScene } from './scenes/shootingStarScene'
import { createPetalScene } from './scenes/petalScene'

/** Fixed twilight sky behind every page: gradient, stars, comet, shooting stars and petals. */
const SkyBackground: React.FC = () => (
  <div aria-hidden className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
    <SkyGradient />
    <SkyCanvas createScene={createStarScene} />
    <SkyCanvas createScene={createCometScene} />
    <SkyCanvas createScene={createShootingStarScene} />
    <SkyCanvas createScene={createPetalScene} />
  </div>
)

export default SkyBackground
