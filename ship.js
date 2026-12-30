import * as T from "three";
export function renderShip(root) {
  const canvas = document.createElement("canvas");
  if (!canvas.getContext("webgl2", { antialias: true, alpha: true })) return;
  const renderer = new T.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
  });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-7, 7, 3, -3, 0.1, 100);
  camera.position.set(5, 5, 14);
  camera.lookAt(0, 0.7, 0);
  const boat = new T.Group();
  scene.add(boat, new T.HemisphereLight(0xffffff, 0xb3d9ee, 1.85));
  const light = new T.DirectionalLight(0xfff5db, 2.1);
  light.position.set(-4, 8, 5);
  scene.add(light);
  function block(x, y, z, w, h, d, color) {
    const mesh = new T.Mesh(
      new T.BoxGeometry(w, h, d),
      new T.MeshStandardMaterial({ color }),
    );
    mesh.position.set(x, y, z);
    boat.add(mesh);
    return mesh;
  }
  const navy = 0x183658,
    white = 0xffffff;
  block(-0.5, 0, 0, 9, 1, 2.4, navy);
  block(-0.5, -0.52, 0, 8.85, 0.18, 2.3, 0xc2482d);
  for (let i = 0; i < 22; i++)
    block(4 + i * 0.055, 0, 0, 0.06, 1, 2.4 - i * 0.1, navy);
  block(-3.45, 1, 0, 1.4, 1.25, 2, white);
  block(-3.45, 1.8, 0, 1.5, 0.36, 2.5, white);
  block(-3.45, 1.84, 0, 1.52, 0.15, 2.52, navy);
  block(-3.6, 2.16, 0, 0.6, 0.4, 0.5, 0xe35b39);
  block(-3.1, 2.34, 0, 0.04, 0.88, 0.05, navy);
  block(-3.1, 2.68, 0, 0.48, 0.04, 0.05, navy);
  for (let i = 0; i < 5; i++)
    for (let j = 0; j < 3; j++)
      for (let k = 0; k < (i === 4 ? 1 : 2); k++) {
        let x = -1.97 + i * 1.31,
          y = 0.79 + k * 0.59,
          z = (j - 1) * 0.74;
        block(
          x,
          y,
          z,
          1.25,
          0.55,
          0.7,
          [0x39759c, 0xd96944, 0xf3b64b, 0x488a8a, 0xe5e7e5][
            (i + j + 2 * k) % 5
          ],
        );
        if (j === 2)
          for (let a = -5; a <= 5; a++)
            block(x + a * 0.1, y, z + 0.35, 0.03, 0.48, 0.02, 0x536679);
      }
  function draw() {
    renderer.render(scene, camera);
  }
  const resize = new ResizeObserver(() => {
    const w = root.clientWidth,
      h = root.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h);
    camera.right = Math.max(6, (w / h) * 2.85);
    camera.left = -camera.right;
    camera.top = (camera.right * h) / w;
    camera.bottom = -camera.top;
    camera.updateProjectionMatrix();
    draw();
  });
  resize.observe(root);
  root.append(canvas);
  root.onpointermove = (e) => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    boat.rotation.y =
      (e.clientX - root.getBoundingClientRect().left) / root.clientWidth - 0.5;
    draw();
  };
  root.onpointerleave = () => {
    boat.rotation.y = 0;
    draw();
  };
  return () => {
    resize.disconnect();
    root.onpointermove = root.onpointerleave = null;
    boat.children.forEach((mesh) => {
      mesh.geometry.dispose();
      mesh.material.dispose();
    });
    renderer.dispose();
    canvas.remove();
  };
}
