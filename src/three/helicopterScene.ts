import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

export interface HelicopterSceneCallbacks {
  onUnrollProgress: (progress: number) => void;
  onCardScreenRect?: (rect: {
    left: number;
    top: number;
    width: number;
    height: number;
  }) => void;
  onContextError?: () => void;
}

export interface HelicopterSceneController {
  replay: () => void;
  dispose: () => void;
}

const _projTopLeft = new THREE.Vector3();
const _projBottomRight = new THREE.Vector3();

function detectSoftwareWebGL(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function buildHelicopterModel(): {
  root: THREE.Group;
  mainRotor: THREE.Group;
  tailRotor: THREE.Group;
} {
  const root = new THREE.Group();

  // Calibrated PBR materials with >= 0.25 roughness variation between adjacent parts
  const hullPaintMat = new THREE.MeshPhysicalMaterial({
    color: 0xf8fafc,
    roughness: 0.18,
    metalness: 0.08,
    clearcoat: 0.85,
    clearcoatRoughness: 0.12,
  });

  const accentStripeMat = new THREE.MeshStandardMaterial({
    color: 0x1496d4,
    roughness: 0.28,
    metalness: 0.15,
  });

  const darkSlateMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.62,
    metalness: 0.2,
  });

  const brushedMetalMat = new THREE.MeshStandardMaterial({
    color: 0xcbd5e1,
    roughness: 0.24,
    metalness: 0.88,
  });

  const canopyGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0x0f172a,
    roughness: 0.06,
    metalness: 0.15,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05,
  });

  // 1. Main Fuselage Cabin (sculpted profile via LatheGeometry rotated along X)
  const cabinPoints = [
    new THREE.Vector2(0.01, -1.35),
    new THREE.Vector2(0.32, -1.2),
    new THREE.Vector2(0.54, -0.82),
    new THREE.Vector2(0.62, -0.25),
    new THREE.Vector2(0.58, 0.45),
    new THREE.Vector2(0.42, 0.95),
    new THREE.Vector2(0.18, 1.32),
    new THREE.Vector2(0.01, 1.42),
  ];
  const cabinGeo = new THREE.LatheGeometry(cabinPoints, 28);
  cabinGeo.rotateZ(Math.PI / 2);
  cabinGeo.scale(1.05, 0.88, 0.82);
  const cabinMesh = new THREE.Mesh(cabinGeo, hullPaintMat);
  cabinMesh.castShadow = true;
  cabinMesh.receiveShadow = true;
  root.add(cabinMesh);

  // 2. Cockpit Windshield Canopy
  const canopyGeo = new THREE.SphereGeometry(0.53, 24, 18, 0, Math.PI * 2, 0, Math.PI * 0.52);
  canopyGeo.scale(1.38, 0.72, 0.8);
  const canopyMesh = new THREE.Mesh(canopyGeo, canopyGlassMat);
  canopyMesh.position.set(0.52, 0.11, 0);
  canopyMesh.rotation.z = -0.35;
  root.add(canopyMesh);

  // 3. Belly Accent Trim Band
  const stripeGeo = new THREE.CylinderGeometry(0.56, 0.52, 1.25, 24);
  stripeGeo.rotateZ(Math.PI / 2);
  stripeGeo.scale(1.0, 0.45, 0.86);
  const stripeMesh = new THREE.Mesh(stripeGeo, accentStripeMat);
  stripeMesh.position.set(0.05, -0.22, 0);
  root.add(stripeMesh);

  // 4. Turbine Engine Cowling & Dual Exhausts
  const cowlingGeo = new THREE.BoxGeometry(1.15, 0.34, 0.48);
  const cowlingMesh = new THREE.Mesh(cowlingGeo, hullPaintMat);
  cowlingMesh.position.set(-0.08, 0.56, 0);
  cowlingMesh.castShadow = true;
  root.add(cowlingMesh);

  const intakeGeo = new THREE.CylinderGeometry(0.13, 0.14, 0.28, 16);
  intakeGeo.rotateZ(Math.PI / 2);
  [-0.14, 0.14].forEach((zOff) => {
    const exhaust = new THREE.Mesh(intakeGeo, darkSlateMat);
    exhaust.position.set(-0.68, 0.56, zOff);
    root.add(exhaust);
  });

  // 5. Tapered Tail Boom
  const boomGeo = new THREE.CylinderGeometry(0.09, 0.22, 2.05, 18);
  boomGeo.rotateZ(Math.PI / 2);
  const boomMesh = new THREE.Mesh(boomGeo, hullPaintMat);
  boomMesh.position.set(-1.95, 0.16, 0);
  boomMesh.castShadow = true;
  root.add(boomMesh);

  // 6. Vertical Tail Fin & Horizontal Stabilizer (ExtrudeGeometry with bevel)
  const finShape = new THREE.Shape();
  finShape.moveTo(0, 0);
  finShape.lineTo(-0.48, 0.72);
  finShape.lineTo(-0.76, 0.72);
  finShape.lineTo(-0.36, -0.18);
  finShape.closePath();

  const finGeo = new THREE.ExtrudeGeometry(finShape, {
    depth: 0.05,
    bevelEnabled: true,
    bevelThickness: 0.015,
    bevelSize: 0.015,
    bevelSegments: 2,
  });
  finGeo.translate(0, 0, -0.025);
  const finMesh = new THREE.Mesh(finGeo, accentStripeMat);
  finMesh.position.set(-2.72, 0.14, 0);
  finMesh.castShadow = true;
  root.add(finMesh);

  const stabGeo = new THREE.BoxGeometry(0.28, 0.04, 0.96);
  const stabMesh = new THREE.Mesh(stabGeo, darkSlateMat);
  stabMesh.position.set(-2.5, 0.18, 0);
  root.add(stabMesh);

  // 7. Landing Skids & Angled Struts
  const skidGeo = new THREE.CylinderGeometry(0.036, 0.036, 2.15, 12);
  skidGeo.rotateZ(Math.PI / 2);
  const strutGeo = new THREE.CylinderGeometry(0.025, 0.025, 0.52, 10);

  [-0.48, 0.48].forEach((zOff) => {
    const skid = new THREE.Mesh(skidGeo, darkSlateMat);
    skid.position.set(0.12, -0.76, zOff);
    skid.castShadow = true;
    root.add(skid);

    // Upturned front skid tip
    const tipGeo = new THREE.CylinderGeometry(0.028, 0.036, 0.24, 10);
    const tip = new THREE.Mesh(tipGeo, darkSlateMat);
    tip.position.set(1.26, -0.68, zOff);
    tip.rotation.z = -0.78;
    root.add(tip);

    [0.52, -0.35].forEach((xOff) => {
      const strut = new THREE.Mesh(strutGeo, brushedMetalMat);
      strut.position.set(xOff, -0.52, zOff * 0.82);
      strut.rotation.x = zOff > 0 ? -0.32 : 0.32;
      root.add(strut);
    });
  });

  // 8. Belly Hoist Winch Anchor
  const winchGeo = new THREE.CylinderGeometry(0.06, 0.06, 0.12, 12);
  const winchMesh = new THREE.Mesh(winchGeo, brushedMetalMat);
  winchMesh.position.set(0.05, -0.52, 0);
  root.add(winchMesh);

  // 9. Main Rotor Mast & 4-Blade Rotor Assembly
  const mastGeo = new THREE.CylinderGeometry(0.065, 0.08, 0.34, 14);
  const mastMesh = new THREE.Mesh(mastGeo, brushedMetalMat);
  mastMesh.position.set(0.02, 0.82, 0);
  root.add(mastMesh);

  const mainRotor = new THREE.Group();
  mainRotor.position.set(0.02, 0.98, 0);

  const hubGeo = new THREE.CylinderGeometry(0.14, 0.14, 0.09, 16);
  const hubMesh = new THREE.Mesh(hubGeo, brushedMetalMat);
  mainRotor.add(hubMesh);

  const bladeGeo = new THREE.BoxGeometry(2.35, 0.022, 0.14);
  const bladeTipGeo = new THREE.BoxGeometry(0.18, 0.024, 0.142);
  const bladeTipMat = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    roughness: 0.3,
  });

  for (let i = 0; i < 4; i++) {
    const arm = new THREE.Group();
    arm.rotation.y = (i * Math.PI) / 2;

    const blade = new THREE.Mesh(bladeGeo, darkSlateMat);
    blade.position.x = 1.24;
    blade.rotation.x = 0.06;
    blade.castShadow = true;
    arm.add(blade);

    const tip = new THREE.Mesh(bladeTipGeo, bladeTipMat);
    tip.position.x = 2.34;
    tip.rotation.x = 0.06;
    arm.add(tip);

    mainRotor.add(arm);
  }

  // Subtle translucent rotor motion-blur disc
  const blurDiscGeo = new THREE.RingGeometry(0.35, 2.42, 48);
  blurDiscGeo.rotateX(-Math.PI / 2);
  const blurDiscMat = new THREE.MeshBasicMaterial({
    color: 0xe2e8f0,
    transparent: true,
    opacity: 0.12,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const blurDisc = new THREE.Mesh(blurDiscGeo, blurDiscMat);
  blurDisc.position.y = 0.01;
  mainRotor.add(blurDisc);

  root.add(mainRotor);

  // 10. Tail Rotor Assembly
  const tailRotor = new THREE.Group();
  tailRotor.position.set(-2.98, 0.48, 0.12);

  const tailHub = new THREE.Mesh(
    new THREE.CylinderGeometry(0.05, 0.05, 0.08, 12).rotateX(Math.PI / 2),
    brushedMetalMat
  );
  tailRotor.add(tailHub);

  const tailBladeGeo = new THREE.BoxGeometry(0.06, 0.68, 0.018);
  const tailBlade1 = new THREE.Mesh(tailBladeGeo, darkSlateMat);
  const tailBlade2 = new THREE.Mesh(tailBladeGeo, darkSlateMat);
  tailBlade2.rotation.z = Math.PI / 2;
  tailRotor.add(tailBlade1, tailBlade2);

  root.add(tailRotor);

  // Scale and orient nicely toward viewer-left/front 3/4 view like the video
  root.scale.setScalar(0.68);
  root.rotation.y = -0.38;

  return { root, mainRotor, tailRotor };
}

export function createHelicopterScene(
  container: HTMLElement,
  callbacks: HelicopterSceneCallbacks
): HelicopterSceneController {
  const isSoftwareGl = detectSoftwareWebGL();
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const scene = new THREE.Scene();
  const skyColor = new THREE.Color(0x1366c5);
  scene.background = skyColor;
  scene.fog = new THREE.FogExp2(0x1366c5, 0.018);

  const width = container.clientWidth || window.innerWidth;
  const height = container.clientHeight || window.innerHeight;

  const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
  camera.position.set(0, 0.15, 11.2);
  camera.lookAt(0, -0.1, 0);

  const renderer = new THREE.WebGLRenderer({
    antialias: !isSoftwareGl,
    powerPreference: 'high-performance',
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
  renderer.setSize(width, height);
  renderer.shadowMap.enabled = !isSoftwareGl;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.domElement.style.display = 'block';
  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';

  container.appendChild(renderer.domElement);

  const handleContextLost = (e: Event) => {
    e.preventDefault();
    callbacks.onContextError?.();
  };
  renderer.domElement.addEventListener('webglcontextlost', handleContextLost);

  // Studio environment reflections
  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  pmremGenerator.dispose();

  // Warm/Cool 3-point lighting rig
  const hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x0f4c99, 1.15);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xfff7ed, 2.1);
  keyLight.position.set(5, 8, 7);
  if (!isSoftwareGl) {
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.left = -5;
    keyLight.shadow.camera.right = 5;
    keyLight.shadow.camera.top = 5;
    keyLight.shadow.camera.bottom = -5;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
  }
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0x7dd3fc, 0.9);
  rimLight.position.set(-6, 4, -4);
  scene.add(rimLight);

  // Helicopter Model
  const { root: helicopter, mainRotor, tailRotor } = buildHelicopterModel();
  scene.add(helicopter);

  // Hoist Cable
  const cableGeo = new THREE.CylinderGeometry(0.012, 0.012, 1, 8);
  const cableMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    roughness: 0.35,
    metalness: 0.8,
  });
  const cableMesh = new THREE.Mesh(cableGeo, cableMat);
  scene.add(cableMesh);

  // 3D Unrolling Scroll Banner Dimensions (in world units)
  const BANNER_WIDTH = 3.55;
  const BANNER_FULL_HEIGHT = 4.35;
  const TOP_Y = 1.82;

  // Top brushed hanger bar
  const topBarGeo = new THREE.CylinderGeometry(0.055, 0.055, BANNER_WIDTH + 0.16, 18);
  topBarGeo.rotateZ(Math.PI / 2);
  const barMat = new THREE.MeshStandardMaterial({
    color: 0xf1f5f9,
    roughness: 0.25,
    metalness: 0.35,
  });
  const topBarMesh = new THREE.Mesh(topBarGeo, barMat);
  topBarMesh.position.set(0, TOP_Y, 0);
  scene.add(topBarMesh);

  // Unrolled white banner sheet
  const sheetGeo = new THREE.PlaneGeometry(BANNER_WIDTH, 1);
  // Shift pivot to top edge so scaling Y unrolls downward
  sheetGeo.translate(0, -0.5, 0);
  const sheetMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.82,
    metalness: 0.02,
    side: THREE.DoubleSide,
  });
  const sheetMesh = new THREE.Mesh(sheetGeo, sheetMat);
  sheetMesh.position.set(0, TOP_Y, 0);
  sheetMesh.receiveShadow = true;
  scene.add(sheetMesh);

  // Subtle shadow edge frame behind sheet
  const backingGeo = new THREE.PlaneGeometry(BANNER_WIDTH + 0.04, 1);
  backingGeo.translate(0, -0.5, 0);
  const backingMat = new THREE.MeshBasicMaterial({
    color: 0x0b3f82,
    transparent: true,
    opacity: 0.28,
  });
  const backingMesh = new THREE.Mesh(backingGeo, backingMat);
  backingMesh.position.set(0.04, TOP_Y - 0.04, -0.04);
  scene.add(backingMesh);

  // Bottom rolling cylinder (thick scroll roll that shrinks slightly as paper unrolls)
  const rollGeo = new THREE.CylinderGeometry(0.18, 0.18, BANNER_WIDTH + 0.06, 24);
  rollGeo.rotateZ(Math.PI / 2);
  const rollMat = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    roughness: 0.45,
    metalness: 0.05,
  });
  const bottomRollMesh = new THREE.Mesh(rollGeo, rollMat);
  bottomRollMesh.position.set(0, TOP_Y, 0.08);
  bottomRollMesh.castShadow = true;
  scene.add(bottomRollMesh);

  if (!isSoftwareGl) {
    renderer.compile(scene, camera);
  }

  let frameId = 0;
  let disposed = false;
  let animTime = prefersReducedMotion ? 5.0 : 0;
  let lastReportProgress = -1;
  const clock = new THREE.Clock();

  function updateScene(elapsed: number, delta: number) {
    // Timeline:
    // 0.0s -> 1.1s : Helicopter flies in from upper right to top-center
    // 1.1s -> 1.5s : Cable drops & scroll bar appears
    // 1.5s -> 3.0s : Scroll unrolls downward smoothly (0 -> 1)
    // 3.0s+        : Gentle hover + rotor spin

    const flyT = THREE.MathUtils.clamp(elapsed / 1.15, 0, 1);
    const flyEase = 1 - Math.pow(1 - flyT, 3);

    const dropT = THREE.MathUtils.clamp((elapsed - 1.05) / 0.4, 0, 1);
    const dropEase = 1 - Math.pow(1 - dropT, 2);

    const unrollT = THREE.MathUtils.clamp((elapsed - 1.45) / 1.55, 0, 1);
    const unrollEase =
      unrollT < 0.5
        ? 4 * unrollT * unrollT * unrollT
        : 1 - Math.pow(-2 * unrollT + 2, 3) / 2;

    // Helicopter position & attitude
    const hoverY = Math.sin(elapsed * 2.4) * 0.06;
    const hoverTiltZ = Math.sin(elapsed * 1.7) * 0.025;
    const heliX = THREE.MathUtils.lerp(5.8, 0, flyEase);
    const heliY = THREE.MathUtils.lerp(3.15, 2.75, flyEase) + hoverY;
    const approachPitch = (1 - flyEase) * 0.16;

    helicopter.position.set(heliX, heliY, 0);
    helicopter.rotation.z = approachPitch + hoverTiltZ;
    helicopter.rotation.x = Math.sin(elapsed * 1.3) * 0.02;

    // Spin rotors
    mainRotor.rotation.y += delta * 24;
    tailRotor.rotation.z += delta * 32;

    // Cable connects helicopter belly winch to top hanger bar
    const winchWorldY = heliY - 0.36;
    const currentTopBarY = THREE.MathUtils.lerp(winchWorldY, TOP_Y, dropEase);
    const cableLen = Math.max(0.01, winchWorldY - currentTopBarY);

    cableMesh.visible = dropT > 0.01;
    cableMesh.position.set(heliX * 0.25, currentTopBarY + cableLen * 0.5, 0);
    cableMesh.scale.set(1, cableLen, 1);

    // Top bar & scroll visibility
    const showScroll = dropT > 0.05;
    topBarMesh.visible = showScroll;
    bottomRollMesh.visible = showScroll;
    sheetMesh.visible = unrollEase > 0.005;
    backingMesh.visible = unrollEase > 0.005;

    topBarMesh.position.set(0, currentTopBarY, 0);
    topBarMesh.scale.setScalar(dropEase);

    const currentHeight = Math.max(0.01, BANNER_FULL_HEIGHT * unrollEase);
    sheetMesh.position.set(0, currentTopBarY, 0);
    sheetMesh.scale.set(1, currentHeight, 1);

    backingMesh.position.set(0.05, currentTopBarY - 0.05, -0.05);
    backingMesh.scale.set(1, currentHeight, 1);

    // Bottom roll follows bottom edge, rotates as it unrolls, and slims down slightly
    const rollRadiusScale = THREE.MathUtils.lerp(1.15, 0.58, unrollEase);
    bottomRollMesh.position.set(0, currentTopBarY - currentHeight, 0.07);
    bottomRollMesh.scale.set(rollRadiusScale, 1, rollRadiusScale);
    bottomRollMesh.rotation.x = unrollEase * Math.PI * 6;

    // Report progress and exact projected screen rectangle of the unrolled sheet
    if (Math.abs(unrollEase - lastReportProgress) > 0.005 || unrollEase === 1) {
      lastReportProgress = unrollEase;
      callbacks.onUnrollProgress(unrollEase);
    }

    if (callbacks.onCardScreenRect) {
      const w = renderer.domElement.clientWidth || window.innerWidth;
      const h = renderer.domElement.clientHeight || window.innerHeight;
      _projTopLeft.set(-BANNER_WIDTH / 2, TOP_Y, 0).project(camera);
      _projBottomRight
        .set(BANNER_WIDTH / 2, TOP_Y - BANNER_FULL_HEIGHT, 0)
        .project(camera);

      const left = ((_projTopLeft.x + 1) / 2) * w;
      const top = ((-_projTopLeft.y + 1) / 2) * h;
      const right = ((_projBottomRight.x + 1) / 2) * w;
      const bottom = ((-_projBottomRight.y + 1) / 2) * h;

      callbacks.onCardScreenRect({
        left,
        top,
        width: Math.max(240, right - left),
        height: Math.max(300, bottom - top),
      });
    }
  }

  function afterDraw(cb: () => void) {
    const gl = renderer.getContext() as WebGL2RenderingContext;
    if (gl && typeof gl.fenceSync === 'function') {
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    } else {
      frameId = window.setTimeout(cb, 80);
    }
  }

  function tick() {
    if (disposed) return;
    const rawDelta = Math.min(clock.getDelta(), 0.05);
    if (!prefersReducedMotion) {
      animTime += rawDelta;
    }
    updateScene(animTime, rawDelta);
    renderer.render(scene, camera);

    if (isSoftwareGl) {
      afterDraw(tick);
    } else {
      frameId = requestAnimationFrame(tick);
    }
  }

  function handleResize() {
    if (disposed) return;
    const w = container.clientWidth || window.innerWidth;
    const h = container.clientHeight || window.innerHeight;
    camera.aspect = w / h;
    // Slightly pull back camera on narrow mobile screens so the 3D banner fits cleanly
    camera.position.z = w < 640 ? 13.8 : 11.2;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
  }

  window.addEventListener('resize', handleResize);
  handleResize();
  tick();

  return {
    replay() {
      animTime = 0;
      lastReportProgress = -1;
      callbacks.onUnrollProgress(0);
    },
    dispose() {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);

      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });
      envTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    },
  };
}
