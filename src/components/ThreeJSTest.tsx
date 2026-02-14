import * as THREE from 'three';
import { useEffect } from 'react';

export const ThreeJSTest = () => {



useEffect(() => {
  const renderer = new THREE.WebGLRenderer();
  const container = document.getElementById('three-js-test');
  renderer.setSize(container.clientWidth, container.clientHeight);
  container.appendChild( renderer.domElement );
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera( 45, window.innerWidth / window.innerHeight, 1, 500 );
  camera.position.set( 0, 0, 20 );
camera.lookAt( 0, 0, 0 );
  
  
  
  const material = new THREE.LineBasicMaterial({ color: 0x0000ff });

  const points = [];
points.push( new THREE.Vector3( - 10, 0, 0 ) );
points.push( new THREE.Vector3( 0, 10, 0 ) );
points.push( new THREE.Vector3( 10, 0, 0 ) );

const geometry = new THREE.BufferGeometry().setFromPoints( points );

const line = new THREE.Line(geometry, material);
const axesHelper = new THREE.AxesHelper(5);
const size = 10;
const divisions = 10;
const gridHelper = new THREE.GridHelper(size, divisions);
scene.add(gridHelper);
  scene.add(line);
  scene.add(axesHelper);
  renderer.render(scene, camera);
  
  
},[]);



  return (
    <div id="three-js-test" className="w-full h-full">
    </div>
  );
};