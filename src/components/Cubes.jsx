
import { useStore } from '../hooks/useStore'
import Cube from './Cube'

export const Cubes = () => {

  const cubes = useStore((state) => state.cubes)

  if (!Array.isArray(cubes)) {
    console.error('cubes is not an array', cubes);
    return null;
  }

  // const [cubes] = useStore((state) => state.cubes || [])
  return (
    <>
      {
        cubes.map(({ key, pos, texture }) => (
          <Cube key={key} position={pos} texture={texture} />
        ))
      }
    </>
  )
}
