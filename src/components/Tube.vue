<script lang="ts" setup>
import * as THREE from 'three'
import texture from '../assets/123.jpeg'

const scene = new THREE.Scene()
const camera = new THREE.PerspectiveCamera(120, window.innerWidth / window.innerHeight, 0.1, 1000)
camera.position.set(0, 0, 500)
const renderer = new THREE.WebGLRenderer()
renderer.setSize(window.innerWidth, window.innerHeight)
document.getElementById('app')?.appendChild(renderer.domElement)

// 三维样条曲线
const path = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-50, 20, 90),
    new THREE.Vector3(-10, 40, 40),
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(60, -60, 0),
    new THREE.Vector3(90, -40, 60),
    new THREE.Vector3(120, 30, 30),
]);

const textureMap = new THREE.TextureLoader().load(texture, (texture) => {
    texture.wrapS = THREE.RepeatWrapping;
    texture.repeat.x = 10;
});

const light = new THREE.AmbientLight(0xff0000);
scene.add(light);

const tubeGeometry = new THREE.TubeGeometry(path, 500, 10, 20, false);
const tubeMaterial = new THREE.MeshLambertMaterial({
    map: textureMap,
    side: THREE.DoubleSide,
    //transparent: true,
    //opacity: 0.5
});

const tube = new THREE.Mesh(tubeGeometry, tubeMaterial)
scene.add(tube)

const points = path.getSpacedPoints(1000);
let i = 0;

const render = () => {
    if (i >= points.length - 1) {
        i = 0;
    }
    camera.position.copy(points[i]);
    camera.lookAt(points[i + 1]);
    renderer.render(scene, camera)
    requestAnimationFrame(render)
    i++
}

renderer.setClearColor(0xffffff);

render()
</script>
<template>
</template>