import * as THREE from "three";

export function createTriangle() {
  const vertices = [-100, 0, 0, 0, 100, 0, 100, 0, 0];
  const geometry = new THREE.BufferGeometry();
  geometry.attributes.position = new THREE.BufferAttribute(
    new Float32Array(vertices),
    3,
  );
  const colors = [1, 0, 0, 0, 1, 0, 0, 0, 1];
  geometry.attributes.color = new THREE.BufferAttribute(
    new Float32Array(colors),
    3,
  );
  const material = new THREE.PointsMaterial({
    size: 20,
    vertexColors: true,
  });
  const lineMaterial = new THREE.LineBasicMaterial({
    linewidth: 20,
    vertexColors: true,
  });
  const points = new THREE.Points(geometry, material);
  const lines = new THREE.Line(geometry, lineMaterial);
  return [points, lines];
}
