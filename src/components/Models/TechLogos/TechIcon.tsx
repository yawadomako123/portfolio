import { Environment, Float, OrbitControls, useGLTF } from "@react-three/drei"


const TechIcon = ({model}:any) => {
   const {scene} =  useGLTF(model.modelPath)
   console.log(scene)
   
 
   return (
    <>
        <ambientLight intensity={0.3}/>
        <directionalLight position={[5,5,5]} intensity={1}/>
        <Environment preset="city"/>
        <OrbitControls enableZoom={false}/>
        <Float speed={5.5} rotationIntensity={0.5} floatIntensity={0.9}>
            <group scale={model.scale} rotation={model.rotation}>
                
                <primitive object={scene as any}/>
               
            </group>
        </Float>
    </>
  )
}

export default TechIcon