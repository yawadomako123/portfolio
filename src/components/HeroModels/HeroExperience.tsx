import { OrbitControls } from "@react-three/drei"
import { Canvas } from "@react-three/fiber"
import { useMediaQuery } from "react-responsive"
import { Room } from "./Room"
import HeroLight from "./HeroLight"
import { Suspense, memo } from "react"


const HeroExperience = memo(() => {
  const isTablet = useMediaQuery({ maxWidth: 1024 })
  const isMobile = useMediaQuery({ maxWidth: 768 })

  return (
    <Canvas
      camera={{ position: [0, 0, 15], fov: 45 }}
      dpr={[1, 2]}
      gl={{
        powerPreference: 'high-performance',
        antialias: false // Disable antialiasing for better performance
      }}
      performance={{ min: 0.5 }} // Allow frame rate to drop to maintain responsiveness
    >
      <Suspense fallback={null}>
        <HeroLight />
        <OrbitControls
          enablePan={false}
          enableZoom={!isTablet}
          maxDistance={20}
          minDistance={5}
          minPolarAngle={Math.PI / 5}
          maxPolarAngle={Math.PI / 2}
        />
        <group
          rotation={[0, -Math.PI / 4, 0]}
          position={isMobile ? [0, -3.5, 0] : [0, -1.5, 0]}
          scale={isMobile ? 0.7 : 1.4}>
          <Room />
        </group>
      </Suspense>
    </Canvas>
  )
})

export default HeroExperience