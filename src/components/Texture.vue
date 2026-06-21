<script setup lang="ts">
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';
import img from '@/assets/123.jpeg';
import { createCurveFromPoints, createMeshFromGeometry, createExtrude } from '../utils/index'
import { createTriangle } from '../utils/biz'

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 300, 0);

const geometry = new THREE.BoxGeometry(20, 20, 20);
const texture = new THREE.TextureLoader().load(img);
// 设置阵列模式
texture.wrapS = THREE.RepeatWrapping;
texture.wrapT = THREE.RepeatWrapping;
// uv两个方向纹理重复数量
texture.repeat.set(2, 2);//注意选择合适的阵列数量
texture.colorSpace = THREE.SRGBColorSpace;
const material = new THREE.MeshPhongMaterial({
    // color: 0xff0000,
    map: texture,
});
const mesh = new THREE.Mesh(geometry, material);
scene.add(mesh);
const light = new THREE.SpotLight(0xffffff, 1000, 100, Math.PI / 4);
light.position.set(40, 20, 40);
const helper = new THREE.SpotLightHelper(light);
scene.add(light, helper);

const ambientLight = new THREE.AmbientLight(0xffff00, 0.2);
scene.add(ambientLight);

const axesHelper = new THREE.AxesHelper(30);
scene.add(axesHelper);

// 添加一个辅助网格地面
const gridHelper = new THREE.GridHelper(200, 50, 0xaaaaaa, 0xaaaaaa);
scene.add(gridHelper);

const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
const container = document.getElementById('app') as HTMLElement;
container.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);


const RADIUS = 200;
let angle = 0;

const render = () => {
    angle += 0.01;
    if (angle > Math.PI * 2) {
        angle = 0;
    }
    camera.position.x = Math.cos(angle) * RADIUS;
    camera.position.z = Math.sin(angle) * RADIUS;
    renderer.render(scene, camera);
    texture.offset.x += 0.01;
    controls.update();

    requestAnimationFrame(render);
};
function resize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}
window.addEventListener('resize', resize);
renderer.setClearColor(0xcccccc);
render();

// 绘制曲线
const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(0, 30, 0),
    new THREE.Vector3(30, 30, 0),
    new THREE.Vector3(30, 30, 30),
    new THREE.Vector3(30, 0, 0),
]);
const points = curve.getPoints(50);
const lineGeometry = new THREE.BufferGeometry().setFromPoints(points);
const lineMaterial = new THREE.LineBasicMaterial({ color: 0xff0000 });
const curveObject = new THREE.Line(lineGeometry, lineMaterial);
scene.add(curveObject);

// 椭圆绘制
const ellipseCurve = new THREE.EllipseCurve(
    0, 0,            // ax, aY
    40, 30,           // xRadius, yRadius
    0, 2 * Math.PI,  // aStartAngle, aEndAngle
    false,            // aClockwise
    0                 // aRotation
);
const ellipsePoints = ellipseCurve.getPoints(50);
const ellipseGeometry = new THREE.BufferGeometry().setFromPoints(ellipsePoints);
const ellipseMaterial = new THREE.LineBasicMaterial({ color: 0x00ff00 });
const ellipseObject = new THREE.Line(ellipseGeometry, ellipseMaterial);
scene.add(ellipseObject);

const pointsGeometry = new THREE.BufferGeometry().setFromPoints(ellipseCurve.getPoints(30));
const pointsMaterial = new THREE.PointsMaterial({ color: 0x0000ff, size: 5, fog: true });
const pointsObject = new THREE.Points(pointsGeometry, pointsMaterial);
scene.add(pointsObject);


// 样本曲线
const splineCurve = new THREE.SplineCurve([
    new THREE.Vector2(-40, 0),
    new THREE.Vector2(-20, 40),
    new THREE.Vector2(0, 20),
    new THREE.Vector2(20, 40),
    new THREE.Vector2(40, 0),
]);
const splinePoints = splineCurve.getPoints(50);
const splineGeometry = new THREE.BufferGeometry().setFromPoints(splinePoints);
const splineMaterial = new THREE.LineBasicMaterial({ color: 0xffff00 });
const splineObject = new THREE.Line(splineGeometry, splineMaterial);
scene.add(splineObject);

// 贝塞尔曲线
const bezierCurve = new THREE.QuadraticBezierCurve(
    new THREE.Vector2(-40, 0),
    new THREE.Vector2(0, 40),
    new THREE.Vector2(40, 0)
);
scene.add(createCurveFromPoints(bezierCurve.getPoints(50), { color: 0x00ffff }));

const R = 80;//圆弧半径
const H = 200;//直线部分高度
// 直线1
const line1 = new THREE.LineCurve(new THREE.Vector2(R, H), new THREE.Vector2(R, 0));
// 圆弧
const arc = new THREE.ArcCurve(0, 0, R, 0, Math.PI, true);
// 直线2
const line2 = new THREE.LineCurve(new THREE.Vector2(-R, 0), new THREE.Vector2(-R, H));

// CurvePath创建一个组合曲线对象
const CurvePath = new THREE.CurvePath();
//line1, arc, line2拼接出来一个U型轮廓曲线，注意顺序
CurvePath.curves.push(line1, arc, line2);
scene.add(createCurveFromPoints(CurvePath.getPoints(50) as THREE.Vector3[], { color: 0xff00ff }));

// 三维样条曲线
const path = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-50, 20, 90),
    new THREE.Vector3(-10, 40, 40),
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(60, -60, 0),
    new THREE.Vector3(70, 0, 80)
]);

// path:路径   40：沿着轨迹细分数  2：管道半径   25：管道截面圆细分数
const tubeGeometry = new THREE.TubeGeometry(path, 40, 2, 25);
const tubeMaterial = new THREE.MeshBasicMaterial({ color: 0xff0000, side: THREE.DoubleSide });
const tubeMesh = new THREE.Mesh(tubeGeometry, tubeMaterial);
scene.add(tubeMesh);


// 旋转几何
// Vector2表示的三个点坐标，三个点构成的轮廓相当于两端直线相连接
const pointsArr = [
    new THREE.Vector2(50, 60),
    new THREE.Vector2(25, 0),
    new THREE.Vector2(50, -60)
];
// LatheGeometry：pointsArr轮廓绕y轴旋转生成几何体曲面
// pointsArr：旋转几何体的旋转轮廓形状
const latheGeometry = new THREE.LatheGeometry(pointsArr);
const latheMaterial = new THREE.MeshBasicMaterial({ color: 0x00ff00, side: THREE.DoubleSide });
const latheMesh = new THREE.Mesh(latheGeometry, latheMaterial);
scene.add(latheMesh);

// Shape
// 一组二维向量表示一个多边形轮廓坐标
const pointsArr2 = [
    new THREE.Vector2(-50, -50),
    new THREE.Vector2(-60, 0),
    new THREE.Vector2(0, 50),
    new THREE.Vector2(60, 0),
    new THREE.Vector2(50, -50),
];
const shape = new THREE.Shape(pointsArr2);
const path1 = new THREE.Path();
path1.absarc(0, 0, 20, 0, 2 * Math.PI);
shape.holes.push(path1);
const shapeGeometry = new THREE.ExtrudeGeometry(shape, { depth: 20 });
const shapeMesh = createMeshFromGeometry(shapeGeometry, { color: 0x00f0ff, trans: true });
shapeMesh.position.x = 100;
scene.add(shapeMesh);
const edgesGeometry = new THREE.EdgesGeometry(shapeGeometry);
const edgesMesh = new THREE.LineSegments(edgesGeometry, new THREE.LineBasicMaterial({ color: 0x000000 }));
edgesMesh.position.x = 100;
scene.add(edgesMesh);

//拉伸造型
const extrudeGeo = new THREE.ExtrudeGeometry(
    new THREE.Shape([
        // 按照特定顺序，依次书写多边形顶点坐标
        new THREE.Vector2(-20, -20), //多边形起点
        new THREE.Vector2(-20, 20),
        new THREE.Vector2(20, 20),
        new THREE.Vector2(20, -20),
    ]),
    {
        depth: 10, //拉伸长度
        bevelSegments: 20, //拉伸圆角弧度
        bevelSize: 5,
        bevelThickness: 5
    }
);
const extrudeMesh = createMeshFromGeometry(extrudeGeo, { color: 0xff00ff });
const box = new THREE.Box3();
box.expandByObject(extrudeMesh);
console.log(box.getSize(new THREE.Vector3()));
scene.add(extrudeMesh);
scene.add(createExtrude());
scene.add(...createTriangle());
</script>
<template></template>