import {
  Group,
  Mesh,
  OrthographicCamera,
  Scene,
  ShaderMaterial,
  WebGLRenderer,
} from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

// The original Blender sculpture uses 21 beveled plates in an orthographic view.
export function orbitScene(canvas: HTMLCanvasElement) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  const scene = new Scene();
  const camera = new OrthographicCamera(-4.25, 4.25, 4.45, -4.45, 0.1, 30);
  camera.position.z = 14;
  const stack = new Group();
  scene.add(stack);
  const geometry = new RoundedBoxGeometry(5.26, 3.56, 0.142, 3, 0.067);

  // Studio lighting in view space. A narrow gap between plates shades the
  // inner faces, while the outer plate reflects a large rectangular light.
  const material = new ShaderMaterial({
    vertexShader: `
      varying vec3 n, p, local;
      void main(){
        local = position;
        n = normalMatrix * normal;
        vec4 view = modelViewMatrix * vec4(position, 1.);
        p = view.xyz;
        gl_Position = projectionMatrix * view;
      }`,
    fragmentShader: `
      varying vec3 n, p, local;
      uniform float outer;
      void main(){
        vec3 N = normalize(n);
        vec3 R = reflect(vec3(0.,0.,-1.), N);
        float edge = min(2.63-abs(local.x),1.78-abs(local.y));
        float exposure = mix(1.-smoothstep(.02,.42,edge),1.,outer);
        float key = dot(N,normalize(vec3(-.6,.75,.45)));
        float rim = pow(1.-max(N.z,0.),3.);
        float light = .46 + .31*key + .055*p.y - .045*p.x;
        vec3 copper = mix(vec3(.34,.058,.015),vec3(1.,.49,.24),clamp(light,0.,1.));
        copper *= .42+.58*exposure;
        float strip = 1.-smoothstep(.08,.55,abs(R.x+.65+.08*p.x));
        float shine = pow(max(0.,R.y),6.) + .48*strip + .47*rim;
        float softbox = 1.-smoothstep(-3.8,-.6,p.x + .65*p.y);
        vec3 color = copper + vec3(.96,.70,.56)*exposure*(shine + .57*softbox*outer);
        color += vec3(.15,.04,.015)*softbox;
        gl_FragColor = vec4(color,1.);
      }`,
    uniforms: { outer: { value: 0 } },
  });
  const cap = material.clone();
  cap.uniforms.outer.value = 1;
  for (let i = -10; i <= 10; i++) {
    const plate = new Mesh(geometry, i === 10 ? cap : material);
    plate.position.z = i * 0.255;
    stack.add(plate);
  }

  function resize() {
    const width = Math.min(
      900,
      Math.round(canvas.clientWidth * window.devicePixelRatio),
    );
    renderer.setSize(width, Math.round((width * 916) / 876), false);
    if (canvas.dataset.ready) renderer.render(scene, camera);
  }
  resize();
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  let phase = 0;
  let previous = 0;
  let frame = 0;
  function animate(now: number) {
    frame = requestAnimationFrame(animate);
    if (now - previous < 32) return;
    phase += (Math.min(65, now - previous) * Math.PI) / 6000;
    previous = now;
    stack.rotation.set(
      1.14 + 0.12 * Math.sin(phase),
      0.2 + 0.18 * Math.sin(phase),
      -0.78 + 0.1 * Math.sin(phase * 2),
      "ZYX",
    );
    stack.position.y = 0.12 * Math.sin(phase * 2);
    stack.children.forEach((plate, index) => {
      const t = index - 10;
      plate.rotation.z =
        t * (0.109 + 0.037 * Math.sin(phase)) + 0.23 * Math.sin(phase * 2);
    });
    renderer.render(scene, camera);
    if (!canvas.dataset.ready) canvas.dataset.ready = "true";
  }
  return {
    play() {
      if (!frame) frame = requestAnimationFrame(animate);
    },
    pause() {
      cancelAnimationFrame(frame);
      frame = 0;
    },
    dispose() {
      this.pause();
      observer.disconnect();
      geometry.dispose();
      material.dispose();
      cap.dispose();
      renderer.dispose();
    },
  };
}
