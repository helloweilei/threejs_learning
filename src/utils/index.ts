import * as THREE from "three";

export function createCurveFromPoints(
  points: THREE.Vector3[] | THREE.Vector2[],
  options?: {
    color?: number;
  },
) {
  options = options || { color: 0xff0000 };
  const curveGeometry = new THREE.BufferGeometry().setFromPoints(points);
  const curveMaterial = new THREE.LineBasicMaterial({ color: options.color });
  const curve = new THREE.Line(curveGeometry, curveMaterial);
  return curve;
}

export function createMeshFromGeometry(
  geometry: THREE.BufferGeometry,
  options?: { color?: number; trans?: boolean },
) {
  options = options || { color: 0x00ff00 };
  const material = new THREE.MeshLambertMaterial({
    color: options.color,
    side: THREE.DoubleSide,
    transparent: options.trans ?? false,
    opacity: options.trans ? 0.3 : 1,
  });
  const mesh = new THREE.Mesh(geometry, material);
  return mesh;
}

export function createExtrude() {
  const shape = new THREE.Shape([
    // 按照特定顺序，依次书写多边形顶点坐标
    new THREE.Vector2(0, 0), //多边形起点
    new THREE.Vector2(0, 10),
    new THREE.Vector2(10, 10),
    new THREE.Vector2(10, 0),
  ]);
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-10, -50, -50),
    new THREE.Vector3(10, 0, 0),
    new THREE.Vector3(8, 50, 50),
    new THREE.Vector3(-5, 0, 100),
  ]);
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: 10,
    extrudePath: curve,
  });
  return createMeshFromGeometry(geometry, { color: 0xffff00 });
}
