'use client'; // 必须标记为客户端组件

import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Preload, useGLTF } from '@react-three/drei';
import type { GLTF } from 'three/examples/jsm/loaders/GLTFLoader.js';

// 类型扩展（可选）
useGLTF.preload('/bicycle.glb');

function Model() {
  const { scene } = useGLTF('/bicycle.glb') as unknown as GLTF;
  return <primitive object={scene} scale={1} position={[0, 0, 0]} />;
}

export default function ModelViewer() {
  return (
    <div style={{ width: '100%', height: '500px', background: '#f0f0f0' }}>
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 10]} intensity={1} />
        <Suspense fallback={null /* or a loader component */}>
          <Model />
          <Preload all />
        </Suspense>
        <OrbitControls enableZoom enablePan enableRotate />
      </Canvas>
    </div>
  );
}