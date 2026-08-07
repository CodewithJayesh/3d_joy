import { Suspense, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Stage, useGLTF } from '@react-three/drei'
import { MathUtils } from 'three'
import useScrollProgress from '../hooks/useScrollProgress'
import './Scene.css'

const MODEL_PATH = '/model/free_porsche_911_carrera_4s.glb'

function Model() {
  const { scene } = useGLTF(MODEL_PATH)
  return <primitive object={scene} />
}

function RotatingModel() {
  const groupRef = useRef()
  const progressRef = useScrollProgress()

  useFrame(() => {
    if (!groupRef.current) return
    const targetY = progressRef.current * Math.PI * 2
    groupRef.current.rotation.y = MathUtils.lerp(groupRef.current.rotation.y, targetY, 0.08)
  })

  return (
    <group ref={groupRef}>
      <Model />
    </group>
  )
}

function Scene() {
  return (
    <div className="scene-background">
      <Canvas camera={{ position: [0, 1, 5], fov: 50 }}>
        <color attach="background" args={['#f7f7f8']} />
        <Suspense fallback={null}>
          <Stage environment="city" intensity={0.6}>
            <RotatingModel />
          </Stage>
        </Suspense>
        <OrbitControls enableDamping makeDefault />
      </Canvas>
    </div>
  )
}

useGLTF.preload(MODEL_PATH)

export default Scene
