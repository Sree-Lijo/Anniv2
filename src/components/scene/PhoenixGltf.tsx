import { useGLTF } from '@react-three/drei'
import { useMemo } from 'react'
import * as THREE from 'three'
import { LOCAL_PHOENIX_PATH } from '../../config/sketchfabModels'

type Props = {
  /** Optional override; defaults to `/models/phoenix.glb` in `public/models`. */
  url?: string
}

/**
 * Drop a Sketchfab-exported `.glb` into `public/models/phoenix.glb` and set
 * `VITE_USE_SKETCHFAB_PHOENIX=true` in `.env` (see `src/config/sketchfabModels.ts` for links).
 */
export function PhoenixGltf({ url }: Props) {
  const src = url || LOCAL_PHOENIX_PATH
  const { scene } = useGLTF(src)

  const clone = useMemo(() => {
    const root = scene.clone(true)
    root.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.castShadow = true
        child.receiveShadow = true
      }
    })
    return root
  }, [scene])

  return <primitive object={clone} position={[0, 2.65, 0]} scale={1.25} />
}
