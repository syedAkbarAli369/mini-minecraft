

import { useFrame, useThree } from '@react-three/fiber'
import { useSphere } from '@react-three/cannon'
import { useEffect, useRef } from 'react';
import { Vector3 } from 'three';
import useKeyboard from '../hooks/useKeyboard';

const JUMP_FORCE = 3;
const SPEED = 3;

const Player = () => {

  console.log()
  const actions = useKeyboard();



  const { camera } = useThree();
  const [ref, api] = useSphere(() => ({
    mass: 1,
    type: 'Dynamic',
    position: [0, 9, 0]
  }))

  const pos = useRef([0, 0, 0]);
  useEffect(() => {
    api.position.subscribe((p) => pos.current = p)
  }, [api.position])

  const vel = useRef([0, 0, 0]);
  useEffect(() => {
    api.velocity.subscribe((p) => vel.current = p)
  }, [api.velocity])

  useFrame(() => {
    camera.position.copy(new Vector3(pos.current[0], pos.current[1], pos.current[2]));
    // api.velocity.set(0, 1, 0);

    const directionVector = new Vector3()

    const frontVector = new Vector3(
      0,
      0,
      (actions.moveBackward ? 1 : 0) - (actions.moveForward ? 1 : 0)
    );

    const sideVector = new Vector3(
      (actions.moveLeft ? 1 : 0) - (actions.moveRight ? 1 : 0),
      0,
      0,
    );

    directionVector
      .subVectors(frontVector, sideVector)
      .normalize()
      .multiplyScalar(SPEED)
      .applyEuler(camera.rotation)

    api.velocity.set(directionVector.x, vel.current[1], directionVector.z)

    if (actions.jump && Math.abs(vel.current[0] < 0.03)) {
      api.velocity.set(vel.current[0], JUMP_FORCE, vel.current[2])
    }
  })

  return (
    <mesh ref={ref}>

    </mesh>
  )
}

export default Player