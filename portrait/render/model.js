import * as THREE from "three";

// Coordinates are in pixels of the resting expression (left half of the atlas).
// Each section specifies height, center line, width radius and depth radius.
const sections = [
  [0, 450, 110, 100],
  [75, 452, 158, 152],
  [157, 454, 185, 186],
  [265, 455, 181, 197],
  [343, 456, 171, 193],
  [401, 456, 170, 202],
  [479, 456, 156, 184],
  [546, 458, 123, 173],
  [579, 459, 83, 162],
  [602, 459, 64, 139],
  [631, 460, 118, 102],
  [743, 461, 139, 105],
  [887, 450, 245, 154],
];
const smooth = THREE.MathUtils.smoothstep;
const lerp = THREE.MathUtils.lerp;
const bell = (u, v) => Math.exp(-(u * u + v * v));

function surface(upper) {
  // Two lips have independent edges which meet at rest. Behind this gap
  // the upper teeth stay fixed to the skull while the lower jaw opens.
  const mesh = new THREE.PlaneGeometry(1, 1, 284, upper ? 168 : 136);
  const pos = mesh.attributes.position;
  const opening = [],
    cheeks = [],
    neck = [],
    smileUV = [],
    wink = [];
  for (let i = 0; i < pos.count; i++) {
    const x = mesh.attributes.uv.getX(i) * 887,
      v = 1 - mesh.attributes.uv.getY(i);
    const u = THREE.MathUtils.clamp((x - 458) / 67, -1, 1);
    const arch = Math.max(0, 1 - u * u);
    const lip = 487 - 4.3 * u - 6.4 * u * u + 0.3 * Math.cos(u * 12);
    const y = upper ? v * lip : lerp(lip, 887, v);
    const k = Math.max(
      1,
      sections.findIndex((p) => p[0] >= y),
    );
    const a = sections[k - 1],
      b = sections[k];
    const [, cx, w, d] = a.map((n, j) =>
      lerp(n, b[j], (y - a[0]) / (b[0] - a[0])),
    );
    const skull = d * Math.sqrt(Math.max(0.03, 1 - 0.86 * ((x - cx) / w) ** 2));
    const chest = 92 + 67 * bell((x - 460) / 325, (y - 824) / 315);
    const nose =
      47 * bell((x - 455) / 37, (y - 421) / 24) +
      33 * bell((x - 455) / 27, (y - 383) / 58) +
      19 * bell((x - 455) / 57, (y - 425) / 20);
    const side = x < 454 ? -1 : 1;
    const cheek = bell((x - (side === -1 ? 365 : 545)) / 61, (y - 399) / 54);
    const eye = bell((x - (side === -1 ? 375 : 529)) / 42, (y - 331) / 23);
    const mouth = bell((x - 458) / 83, (y - 491) / 35);
    const z =
      lerp(skull, chest, smooth(y, 566, 713)) +
      nose +
      20 * cheek -
      13 * eye +
      17 * mouth;
    pos.setXYZ(i, x - 443.5, 443.5 - y, z - 96);
    mesh.attributes.uv.setXY(i, x / 1774, 1 - y / 887);
    const edge = 1 - smooth(Math.abs(x - 458), 63, 97);
    const upperDelta = (484 - 3.6 * u - 5.3 * u * u - lip) * edge;
    const aperture = 20.8 * arch ** 0.75;
    const jaw = bell((x - 458) / 105, (y - 554) / 68);
    const jawRise = smooth(y, lip, lip + 76);
    const chin = jaw * jawRise;
    const dy = upper
      ? upperDelta * Math.exp(-(((y - lip) / 22) ** 2))
      : (upperDelta + aperture) *
          (1 - jawRise) *
          Math.exp(-(((y - lip) / 72) ** 2)) +
        8.7 * chin;
    const raise = smooth(Math.abs(y - lip), 0, 40);
    const corner = bell((x - (458 + side * 66)) / 29, (y - lip) / 30);
    const dx = side * (1.3 * corner + 0.55 * chin);
    opening.push(dx, -dy, -4 * chin + 1.6 * mouth);
    smileUV.push((x + dx + 871) / 1774, 1 - (y + dy) / 887);
    const lowerLid = bell(
      (x - (side === -1 ? 375 : 529)) / 39,
      (y - (side === -1 ? 345 : 338)) / 10,
    );
    const lift = cheek * raise;
    cheeks.push(
      side * 1.6 * lift,
      4.5 * lift + 2.15 * lowerLid + 1.8 * corner,
      4.5 * lift,
    );
    wink.push(side, 4.3 * cheek + 2.9 * lowerLid, 2.5 * cheek);
    neck.push(1 - smooth(y, 571, 740));
  }
  for (const [key, arr, size] of [
    ["opening", opening, 3],
    ["cheeks", cheeks, 3],
    ["neck", neck, 1],
    ["smileUV", smileUV, 2],
    ["wink", wink, 3],
  ]) {
    mesh.setAttribute(key, new THREE.Float32BufferAttribute(arr, size));
  }
  mesh.computeVertexNormals();
  return mesh;
}

const vertexShader = `
  attribute vec3 opening, cheeks, wink;
  attribute vec2 smileUV;
  attribute float neck;
  uniform mat3 turn;
  uniform float smile, lift;
  uniform vec2 shut;
  varying vec2 rest, happy;
  varying float light;
  void main(){
    vec3 pivot=vec3(10.,-40.,-55.);
    float squeeze=wink.x<0.?max(shut.x-shut.y,0.):max(shut.y-shut.x,0.);
    vec3 face=position+opening*smile+cheeks*lift+vec3(0.,wink.yz)*squeeze;
    vec3 p=mix(face,turn*(face-pivot)+pivot,neck);
    rest=uv;
    happy=smileUV;
    light=1.+.21*dot(turn*normal-normal,vec3(-.55,.72,.5))*neck;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
  }`;

const fragmentShader = `
  uniform sampler2D atlas;
  uniform vec2 gaze, shut;
  uniform float smile;
  varying vec2 rest, happy;
  varying float light;
  vec4 readAt(vec2 p){
    return texture2D(atlas,vec2(p.x/1774.,1.-p.y/887.));
  }
  void main(){
    vec2 p=vec2(rest.x*1774.,(1.-rest.y)*887.);
    vec4 color=readAt(p);
    if(color.a<.01)discard;
    // Expression-specific skin, kept local to the mouth. The eyes are
    // controlled independently, including during a unilateral wink.
    float lips=1.-smoothstep(.68,1.,length((p-vec2(458.,489.))/vec2(98.,69.)));
    color.rgb=mix(color.rgb,texture2D(atlas,happy).rgb,lips*smoothstep(.05,.95,smile));
    bool left=p.x<452.;
    vec2 q=p-(left?vec2(374.,334.):vec2(529.,327.));
    q.y-=q.x*(left?.061:-.136);
    if(abs(q.x)<48. && abs(q.y)<30.){
      float iris=1.-smoothstep(.45,1.,length(q/vec2(34.,11.8)));
      color.rgb=readAt(p-iris*vec2(6.8,3.0)*gaze).rgb;
      float blink=left?shut.x:shut.y;
      if(blink>0.){
        float f=clamp(q.x/38.,-1.,1.);
        float upper=-8.5+10.*f*f;
        float lower=8.-5.5*f*f;
        float boundary=mix(upper,lower,blink);
        float side=1.-smoothstep(.79,1.14,abs(f)*abs(q.x/38.));
        float cover=(1.-smoothstep(boundary-.8,boundary+1.65,q.y))*smoothstep(upper-11.,upper-3.,q.y);
        vec3 lid=readAt(p-vec2(0.,15.6+.5*(q.y-boundary))).rgb;
        lid=mix(lid,readAt(p-vec2(0.,23.+.4*(q.y-boundary))).rgb,.55);
        float line=exp(-pow(abs((q.y-boundary)/1.95),2.));
        vec3 lash=lid*vec3(.105,.075,.077);
        color.rgb=mix(color.rgb,lid,side*cover*smoothstep(.01,.42,blink));
        color.rgb=mix(color.rgb,lash,side*line*smoothstep(.0,.72,blink));
      }
    }
    gl_FragColor=vec4(color.rgb*light,color.a);
    #include <colorspace_fragment>
  }`;

export async function createRig() {
  const atlas = await new THREE.TextureLoader().loadAsync("./expressions.png");
  atlas.colorSpace = THREE.SRGBColorSpace;
  const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true,
    preserveDrawingBuffer: true,
  });
  renderer.setSize(720, 720);
  const camera = new THREE.OrthographicCamera(
    -443.5,
    443.5,
    455.5,
    -431.5,
    1,
    3000,
  );
  camera.position.z = 1450;
  const scene = new THREE.Scene();
  const uniforms = {
    atlas: { value: atlas },
    gaze: { value: new THREE.Vector2() },
    shut: { value: new THREE.Vector2() },
    turn: { value: new THREE.Matrix3() },
    smile: { value: 0 },
    lift: { value: 0 },
  };
  const skin = new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms,
    transparent: true,
    side: THREE.DoubleSide,
  });
  for (const half of [true, false])
    scene.add(new THREE.Mesh(surface(half), skin));
  // The dental surface sits just behind the lips. Its texture is sampled in
  // the open pose so the teeth do not stretch when the jaw changes angle.
  const teeth = new THREE.PlaneGeometry(144, 50, 54, 8);
  for (let i = 0; i < teeth.attributes.position.count; i++) {
    const dx = teeth.attributes.position.getX(i),
      dy = teeth.attributes.position.getY(i);
    teeth.attributes.position.setXYZ(
      i,
      dx + 14.5,
      dy - 46.5,
      85 - 26 * (dx / 72) ** 2,
    );
    teeth.attributes.uv.setXY(i, (1329 + dx) / 1774, 1 - (490 - dy) / 887);
  }
  const dental = new THREE.Mesh(
    teeth,
    new THREE.MeshBasicMaterial({ map: atlas }),
  );
  scene.add(dental);
  const pivot = new THREE.Vector3(10, -40, -55);
  return function draw({
    x = 0,
    y = 0,
    smile = 0,
    lift = smile,
    shut = [0, 0],
    tilt = 0,
    nod = 0,
  }) {
    const euler = new THREE.Euler(
      0.046 * y + 0.017 * nod,
      0.069 * x,
      -0.015 * x + 0.027 * tilt,
    );
    const rotation = new THREE.Matrix4().makeRotationFromEuler(euler);
    uniforms.turn.value.setFromMatrix4(rotation);
    uniforms.gaze.value.set(x, y);
    uniforms.smile.value = smile;
    uniforms.lift.value = lift;
    uniforms.shut.value.set(...shut);
    dental.setRotationFromEuler(euler);
    dental.position.copy(pivot).applyMatrix4(rotation).negate().add(pivot);
    dental.visible = smile > 0;
    renderer.render(scene, camera);
    return renderer.domElement.toDataURL("image/webp", 0.92).split(",")[1];
  };
}
