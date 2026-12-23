'use client'

import React from 'react'
import SkyGradient from './SkyGradient'
import SkyCanvas from './SkyCanvas'
import { createLayeredScene } from './scenes/layeredScene'
import { createStarScene } from './scenes/starScene'
import { createCometScene } from './scenes/cometScene'
import { createShootingStarScene } from './scenes/shootingStarScene'
import { createPetalScene } from './scenes/petalScene'

/** Stars, comet, shooting stars and petals, drawn back to front on a single canvas. */
const createSkyScene = createLayeredScene([
  createStarScene,
  createCometScene,
  createShootingStarScene,
  createPetalScene,
])

/** Fixed twilight sky behind every page: gradient plus the animated sky canvas. */
const SkyBackground: React.FC = () => (
  <div aria-hidden className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
    <SkyGradient />
    <SkyCanvas createScene={createSkyScene} />
  </div>
)

export default SkyBackground
