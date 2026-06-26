import { Canvas } from '@react-three/fiber';
import { Float, PerspectiveCamera, OrbitControls } from '@react-three/drei';

export default function Hero3D() {
  return (
    <div className="fixed inset-0 -z-10 h-screen w-full">
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 0, 10]} />
        
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={2} />
        {/* Added a secondary blue light to mix with the yellow for a premium sheen */}
        <pointLight position={[-10, -10, -5]} intensity={1} color="#FFC801" />
        <pointLight position={[10, -10, 5]} intensity={0.5} color="#F1F6F4" />
        
        {/* Shifted WAY right (position=[4, 0, 0]) and made slightly larger */}
        <Float speed={2} rotationIntensity={1.5} floatIntensity={1.5} position={[4, 0, 0]}>
          <mesh>
            <icosahedronGeometry args={[3, 2]} />
            <meshStandardMaterial 
              color="#114C5A" 
              wireframe={true} 
              emissive="#FFC801"
              emissiveIntensity={0.5}
            />
          </mesh>
        </Float>
        
        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={1} />
      </Canvas>
    </div>
  );
}