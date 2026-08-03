import { useFrame } from "@react-three/fiber";
import { RigidBody } from "@react-three/rapier";
import { useMemo, type PropsWithChildren } from "react";
import * as THREE from "three";
import type { Object3D } from "three";

interface StairsProps extends Partial<Object3D> {
   steps: number
}

const StairsVertexShader: string = `
uniform float camera_z;
varying vec4 var_pos;

void main() {
  vec4 modelPosition = modelMatrix * vec4(position, 1.0);
  var_pos = modelPosition;

  float stairOffsetFront = (round((modelPosition.z - 0.25) * 2.0) / 2.0 + 2.0) - camera_z;
  float stairOffsetBack = camera_z - (round((modelPosition.z + 1.25) * 2.0) / 2.0 - 3.0);

  modelPosition.y += min(
    stairOffsetFront * stairOffsetFront * stairOffsetFront,
    0.0
  );

  modelPosition.y += min(
    stairOffsetBack * stairOffsetBack * stairOffsetBack,
    0.0
  );

  vec4 viewPosition = viewMatrix * modelPosition;
  vec4 projectedPosition = projectionMatrix * viewPosition;

  gl_Position = projectedPosition;
}`

const StairsFragmentShader: string = `
uniform float camera_z;
varying vec4 var_pos;

void main() {
  float alpha = 1.0 - ((round((var_pos.z - 0.25) * 2.0) / 2.0 + 3.75) - camera_z);
  float alpha2 = 1.0 - (camera_z - (round((var_pos.z + 1.25) * 2.0) / 2.0 - 4.6));

  if (alpha * alpha2 < 0.01) {
    discard;
  }

  gl_FragColor = vec4(vec3(1.0), alpha * alpha2);
}`

export default function Stairs(props: StairsProps) {
    const stepHeight = 0.25;
    const stepDepth = 0.3;
    const stepWidth = 4;
    const stepdistance = 0.2;

    const totalDepth = props.steps * (stepDepth + stepdistance);

    const rampAngle = Math.atan2(stepHeight, (stepDepth + stepdistance));

    const rampCenterY = props.position!.y + 7.75;
    const rampCenterZ = props.position!.z - 15;

    // One shared material for all stairs
    const material = useMemo(() => {
        return new THREE.ShaderMaterial({
            vertexShader: StairsVertexShader,
            fragmentShader: StairsFragmentShader,
            transparent: true,
            uniforms: {
                camera_z: {
                    value: 0
                }
            },
            depthWrite: false,
            depthTest: true,
            blending: THREE.NormalBlending,
            premultipliedAlpha: true,
        });
    }, []);

    // Update the actual material uniform
    useFrame(({ camera }) => {
        material.uniforms.camera_z.value = camera.position.z;
    });

    return (
        <>
            <group position={props.position!}>
                {Array.from({ length: props.steps }, (_, step) => (
                    <mesh
                        key={step}
                        castShadow
                        receiveShadow
                        material={material}
                        position={[
                            0,
                            step * stepHeight + 3 * stepHeight / 4,
                            -step * (stepDepth + stepdistance),
                        ]}
                    >
                        <boxGeometry args={[stepWidth, stepHeight / 2, stepDepth]} />
                    </mesh>
                ))}
            </group>

            <RigidBody type="fixed" colliders="trimesh" key={props.steps}>
                <mesh
                    position={[0, rampCenterY, rampCenterZ]}
                    rotation={[rampAngle, 0, 0]}
                >
                    <boxGeometry args={[stepWidth, 0.05, totalDepth]} />
                    <meshStandardMaterial
                        color="blue"
                        transparent
                        opacity={0}
                        depthWrite={false}
                    />
                </mesh>
            </RigidBody>
        </>
    );
}