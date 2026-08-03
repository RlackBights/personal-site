import { useLoader } from "@react-three/fiber";
import type { Object3D } from "three";
import { OBJLoader } from "three/addons/loaders/OBJLoader.js"

interface ModelProps extends Partial<Object3D> {
  modelLocation: string;
}


export default function Model(props: ModelProps) {
    let obj = useLoader(OBJLoader, props.modelLocation);
    obj.traverse((o) => {
        if (props.castShadow) o.castShadow = true;
        if (props.receiveShadow) o.receiveShadow = true;
    })
    
    return <primitive object={obj} {...props} />
}