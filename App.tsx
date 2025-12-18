
import React, { Suspense, useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars, PerspectiveCamera, Float } from '@react-three/drei';
import { EffectComposer, Bloom, Noise, Vignette } from '@react-three/postprocessing';
import { ParticleTree } from './components/ParticleTree';
import { SnowParticles } from './components/SnowParticles';
import { Overlay } from './components/Overlay';
import { LoadingScreen } from './components/LoadingScreen';

const App: React.FC = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isTreeFormed, setIsTreeFormed] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  const toggleTreeState = () => {
    setIsTreeFormed(!isTreeFormed);
  };

  return (
    <div className="relative w-full h-screen bg-[#050505]">
      {!isLoaded && <LoadingScreen />}
      
      <div className={`transition-opacity duration-1000 ${isLoaded ? 'opacity-100' : 'opacity-0'} w-full h-full`}>
        <Canvas 
          shadows 
          gl={{ antialias: false, stencil: false, depth: true }}
          dpr={[1, 2]}
        >
          <PerspectiveCamera makeDefault position={[0, 4, 15]} fov={45} />
          
          <color attach="background" args={['#050505']} />
          
          <Suspense fallback={null}>
            <ambientLight intensity={0.2} />
            <pointLight position={[10, 10, 10]} intensity={1.5} color="#ffd700" />
            <pointLight position={[-10, 5, -10]} intensity={1.5} color="#ff69b4" />
            
            <Float speed={isTreeFormed ? 1.5 : 0.5} rotationIntensity={isTreeFormed ? 0.5 : 0.2} floatIntensity={0.5}>
              <ParticleTree isFormed={isTreeFormed} />
            </Float>
            
            <SnowParticles count={1000} />
            
            <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
            
            <EffectComposer disableNormalPass>
              <Bloom 
                intensity={1.8} 
                luminanceThreshold={0.15} 
                luminanceSmoothing={0.9} 
                height={300} 
              />
              <Noise opacity={0.02} />
              <Vignette eskil={false} offset={0.1} darkness={1.1} />
            </EffectComposer>
          </Suspense>

          <OrbitControls 
            enablePan={false} 
            maxDistance={30} 
            minDistance={8} 
            autoRotate={isTreeFormed}
            autoRotateSpeed={0.5}
            maxPolarAngle={Math.PI / 1.8}
            minPolarAngle={Math.PI / 3}
          />
        </Canvas>

        <Overlay isTreeFormed={isTreeFormed} onToggle={toggleTreeState} />
      </div>
    </div>
  );
};

export default App;
