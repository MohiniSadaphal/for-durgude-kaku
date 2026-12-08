import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { ShaderPass } from "three/addons/postprocessing/ShaderPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";

/**
 * Vintage 16mm / Golden-Hour Film Post Shader
 * Lifted dusty-plum shadows, warm golden highlights, cherry reds, edge CA, grain & flicker.
 */
const VintageFilmShader = {
  uniforms: {
    tDiffuse: { value: null },
    uTime: { value: 0 },
    uGrainAmount: { value: 0.055 },
    uReducedMotion: { value: 0.0 }
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform float uGrainAmount;
    uniform float uReducedMotion;
    varying vec2 vUv;

    float hash12(vec2 p) {
      vec3 p3 = fract(vec3(p.xyx) * 0.1031);
      p3 += dot(p3, p3.yzx + 33.33);
      return fract((p3.x + p3.y) * p3.z);
    }

    void main() {
      vec2 centered = vUv - 0.5;
      float dist = length(centered);

      // Subtle chromatic aberration near edges
      vec2 caOffset = centered * (0.0028 * dist);
      float r = texture2D(tDiffuse, vUv + caOffset).r;
      float g = texture2D(tDiffuse, vUv).g;
      float b = texture2D(tDiffuse, vUv - caOffset).b;
      vec3 col = vec3(r, g, b);

      // Golden-hour faded film grade: lift shadows to warm plum-umber, warm highlights, mute harsh greens
      vec3 shadowLift = vec3(0.032, 0.012, 0.026);
      col = mix(shadowLift, vec3(1.0), col * 0.90);

      float luma = dot(col, vec3(0.299, 0.587, 0.114));
      // Slightly desaturate greens, enrich cherry reds & golden highlights
      vec3 muted = mix(vec3(luma), col, 0.86);
      col = mix(col, muted, clamp((col.g - col.r) * 2.0, 0.0, 0.45));
      col.r *= 1.07;
      col.g *= 0.99;
      col.b *= 0.90;
      col += vec3(0.04, 0.02, 0.004) * smoothstep(0.55, 1.0, luma);

      // Subtle 16mm brightness flicker
      float flicker = 1.0 + (1.0 - uReducedMotion) * (sin(uTime * 11.3) * 0.008 + sin(uTime * 23.7) * 0.005);
      col *= flicker;

      // Fine animated 16mm grain
      float grain = (hash12(vUv * 540.0 + fract(uTime * 24.0) * 100.0) - 0.5) * uGrainAmount * (1.0 - 0.65 * uReducedMotion);
      col += grain;

      // Occasional tiny flickering film dust speck
      float dustCell = hash12(floor(vUv * vec2(110.0, 190.0)) + floor(uTime * 8.0));
      if (dustCell > 0.99935 && uReducedMotion < 0.5) {
        col += vec3(0.14, 0.11, 0.09);
      }

      // Soft warm vignette
      float vig = smoothstep(0.86, 0.34, dist);
      col *= mix(0.68, 1.0, vig);

      gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
    }
  `
};

/* ============================================================================
 *  PROCEDURAL CANVAS TEXTURES (ZERO EXTERNAL FLOWER/LEAF/VASE IMAGES)
 * ============================================================================ */
function makeCanvas(w, h, drawFn) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d");
  drawFn(ctx, w, h);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

function createWoodTexture() {
  const tex = makeCanvas(512, 512, (ctx, w, h) => {
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, "#4b2b1f");
    grad.addColorStop(0.5, "#5a3526");
    grad.addColorStop(1, "#3e2218");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    for (let i = 0; i < 240; i++) {
      const y = (i / 240) * h;
      ctx.strokeStyle = i % 3 === 0 ? "rgba(30, 14, 10, 0.22)" : "rgba(128, 78, 52, 0.14)";
      ctx.lineWidth = 1 + (i % 3);
      ctx.beginPath();
      ctx.moveTo(0, y);
      for (let x = 0; x <= w; x += 32) {
        ctx.lineTo(x, y + Math.sin(x * 0.02 + i * 0.4) * 4);
      }
      ctx.stroke();
    }
  });
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function createDoilyTexture() {
  return makeCanvas(512, 512, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    const cx = w / 2;
    const cy = h / 2;
    ctx.strokeStyle = "rgba(250, 240, 224, 0.88)";
    ctx.fillStyle = "rgba(250, 240, 224, 0.22)";

    for (let r = 38; r <= 215; r += 26) {
      ctx.lineWidth = r > 190 ? 3 : 2;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
    }
    const spokes = 28;
    for (let i = 0; i < spokes; i++) {
      const a = (i / spokes) * Math.PI * 2;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * 38, cy + Math.sin(a) * 38);
      ctx.lineTo(cx + Math.cos(a) * 215, cy + Math.sin(a) * 215);
      ctx.stroke();

      // Scalloped outer lace arches
      const aNext = ((i + 0.5) / spokes) * Math.PI * 2;
      ctx.beginPath();
      ctx.arc(cx + Math.cos(aNext) * 218, cy + Math.sin(aNext) * 218, 22, 0, Math.PI * 2);
      ctx.stroke();
    }
  });
}

function createLaceCurtainTexture() {
  return makeCanvas(256, 256, (ctx, w, h) => {
    ctx.fillStyle = "rgba(255, 246, 232, 0.26)";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "rgba(255, 250, 240, 0.62)";
    ctx.lineWidth = 1.5;
    for (let y = 0; y <= h; y += 24) {
      for (let x = 0; x <= w; x += 24) {
        ctx.beginPath();
        ctx.arc(x + ((y / 24) % 2) * 12, y, 10, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
  });
}

function createVelvetBumpTexture() {
  return makeCanvas(128, 128, (ctx, w, h) => {
    const img = ctx.createImageData(w, h);
    for (let i = 0; i < img.data.length; i += 4) {
      const v = 115 + Math.floor(Math.random() * 35);
      img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
      img.data[i + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
  });
}

function createLeafTexture() {
  const tex = makeCanvas(128, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, h, 0, 0);
    g.addColorStop(0, "#2f4d2d");
    g.addColorStop(0.6, "#4d7044");
    g.addColorStop(1, "#6c8b5a");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "rgba(165, 195, 130, 0.45)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(w / 2, h);
    ctx.lineTo(w / 2, 10);
    ctx.stroke();
    for (let y = 36; y < h - 24; y += 24) {
      ctx.beginPath();
      ctx.moveTo(w / 2, y);
      ctx.quadraticCurveTo(w * 0.78, y - 10, w * 0.9, y - 22);
      ctx.moveTo(w / 2, y);
      ctx.quadraticCurveTo(w * 0.22, y - 10, w * 0.1, y - 22);
      ctx.stroke();
    }
  });
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSkyTexture() {
  const tex = makeCanvas(256, 512, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0.0, "#4c2c44");
    g.addColorStop(0.28, "#8c4a58");
    g.addColorStop(0.56, "#d97a63");
    g.addColorStop(0.78, "#f7b579");
    g.addColorStop(1.0, "#ffe4ad");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  });
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createGlowSpriteTexture() {
  return makeCanvas(128, 128, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    g.addColorStop(0, "rgba(255, 250, 238, 1)");
    g.addColorStop(0.35, "rgba(255, 224, 178, 0.55)");
    g.addColorStop(1, "rgba(255, 200, 150, 0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  });
}

/* ============================================================================
 *  PROCEDURAL 3D FLOWER & BOTANICAL GEOMETRY BUILDERS
 * ============================================================================ */
function buildCurvedPetalGeometry(width, height, cupDepth, ruffleAmp, baseColorHex, edgeColorHex) {
  const segX = 4;
  const segY = 5;
  const geom = new THREE.PlaneGeometry(width, height, segX, segY);
  // Shift pivot to bottom stem attachment of petal
  geom.translate(0, height * 0.5, 0);

  const pos = geom.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  const cBase = new THREE.Color(baseColorHex);
  const cEdge = new THREE.Color(edgeColorHex);
  const cTmp = new THREE.Color();

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const u = Math.max(-1, Math.min(1, x / (width * 0.5))); // -1..1
    const v = Math.max(0, Math.min(1, y / height)); // 0..1 (clamped to avoid Math.pow NaN!)

    // Taper bottom, round top like an organic rose petal
    const widthProfile = Math.sin(Math.pow(v, 0.55) * Math.PI * 0.88) * 1.05 + 0.12;
    const nx = x * widthProfile;

    // Spoon cup + outward tip curl + gentle ruffled edge
    const cupZ = (1.0 - u * u) * Math.sin(v * Math.PI) * cupDepth;
    const tipCurl = Math.pow(v, 2.2) * (-cupDepth * 0.95);
    const ruffle = Math.pow(v, 1.8) * Math.sin(u * Math.PI * 2.2) * ruffleAmp;

    pos.setXYZ(i, nx, y, cupZ + tipCurl + ruffle);

    cTmp.copy(cBase).lerp(cEdge, Math.pow(v, 0.72));
    colors[i * 3] = cTmp.r;
    colors[i * 3 + 1] = cTmp.g;
    colors[i * 3 + 2] = cTmp.b;
  }

  geom.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  geom.computeVertexNormals();
  return geom;
}

function buildLeafGeometry() {
  const geom = new THREE.PlaneGeometry(0.14, 0.24, 3, 4);
  geom.translate(0, 0.12, 0);
  const pos = geom.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const v = Math.max(0, Math.min(1, y / 0.24));
    const shape = Math.sin(v * Math.PI);
    pos.setX(i, x * shape);
    pos.setZ(i, -Math.pow(v, 1.8) * 0.035 + Math.abs(x) * 0.18);
  }
  geom.computeVertexNormals();
  return geom;
}

function injectBacklitSssAndSway(material, sharedUniforms, phase, amp = 0.03) {
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = sharedUniforms.uTime;
    shader.uniforms.uSunDir = sharedUniforms.uSunDir;
    shader.uniforms.uPhase = { value: phase };
    shader.uniforms.uAmp = { value: amp };

    shader.vertexShader = shader.vertexShader
      .replace(
        "#include <common>",
        `#include <common>
         uniform float uTime;
         uniform float uPhase;
         uniform float uAmp;
         varying vec3 vWorldPosSss;`
      )
      .replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
         float sway = sin(uTime * 1.45 + uPhase) * uAmp;
         transformed.x += sway * max(0.0, transformed.y + 0.15);
         transformed.z += cos(uTime * 1.15 + uPhase) * (uAmp * 0.55) * max(0.0, transformed.y + 0.15);`
      )
      .replace(
        "#include <worldpos_vertex>",
        `#include <worldpos_vertex>
         vWorldPosSss = (modelMatrix * vec4(transformed, 1.0)).xyz;`
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
         uniform vec3 uSunDir;
         varying vec3 vWorldPosSss;`
      )
      .replace(
        "#include <dithering_fragment>",
        `
         vec3 viewD = normalize(cameraPosition - vWorldPosSss);
         float backGlow = pow(clamp(dot(viewD, -uSunDir), 0.0, 1.0), 2.4);
         float rimGlow = pow(1.0 - abs(dot(normalize(vNormal), viewD)), 2.2);
         gl_FragColor.rgb += diffuseColor.rgb * vec3(1.18, 0.72, 0.42) * (backGlow * 0.36 + rimGlow * 0.24);
         #include <dithering_fragment>`
      );
  };
}

/* ============================================================================
 *  MAIN 3D BOUQUET DIORAMA CONTROLLER
 * ============================================================================ */
export class GoldenHourBouquet3D {
  constructor(mountEl, callbacks = {}) {
    this.mountEl = mountEl;
    this.callbacks = callbacks;
    this.reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.sharedUniforms = {
      uTime: { value: 0 },
      uSunDir: { value: new THREE.Vector3(-0.7, 0.35, -0.62).normalize() }
    };

    this.flowers = [];
    this.polaroidMeshes = [];
    this.activePolaroid = null;
    this.polaroidTimer = 0;

    this.holdAmount = 0;
    this.isRevealed = false;
    this.revealElapsed = 0;
    this.revealStarted = false;
    this.textShown = false;

    this.qualityTier = 2; // 2 = full post (bloom+film), 1 = film only, 0 = direct render
    this.fpsSamples = [];
    this.avgFps = 60;
    this.fpsEvaluated = false;

    this.disposed = false;
    this.paused = false;
    this.rafId = 0;
    this.clock = new THREE.Clock();
  }

  init() {
    const testCanvas = document.createElement("canvas");
    const gl = testCanvas.getContext("webgl2") || testCanvas.getContext("webgl");
    if (!gl) {
      this.callbacks.onWebGLUnavailable?.();
      return false;
    }

    const width = this.mountEl.clientWidth || 390;
    const height = this.mountEl.clientHeight || 844;
    const maxDpr = navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4 ? 1.5 : 2;

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: "high-performance",
      alpha: false
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
    this.renderer.setSize(width, height);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.06;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.mountEl.appendChild(this.renderer.domElement);

    this.renderer.domElement.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
      this.paused = true;
    });
    this.renderer.domElement.addEventListener("webglcontextrestored", () => {
      this.paused = false;
    });

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x28121d);
    this.scene.fog = new THREE.FogExp2(0x3a1c27, 0.065);

    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    this.scene.environmentIntensity = 0.48;
    pmrem.dispose();

    this.camera = new THREE.PerspectiveCamera(48, width / height, 0.08, 30);
    // Start low & close on the glowing hero rosebud for anticipation
    this.camera.position.set(0.12, 1.56, 0.88);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.06;
    this.controls.enablePan = false;
    this.controls.minDistance = 1.45;
    this.controls.maxDistance = 4.4;
    this.controls.maxPolarAngle = Math.PI * 0.475; // Never clip below table
    this.controls.minPolarAngle = Math.PI * 0.14;
    this.controls.target.set(0, 1.48, 0.02);
    this.camera.lookAt(0, 1.48, 0.02);
    this.controls.enabled = false; // Enabled after reveal camera settles

    this.setupLighting();
    this.buildEnvironment();
    this.buildTableAndProps();
    this.buildBouquet();
    this.buildParticlesAndAtmosphere();
    this.setupPostProcessing(width, height);
    this.setupInteractions();

    window.addEventListener("resize", () => this.onResize());
    this.loop();
    return true;
  }

  setupLighting() {
    // Strong warm golden-hour key light from window
    this.sunLight = new THREE.DirectionalLight(0xffb870, 2.25);
    this.sunLight.position.set(-2.6, 3.4, -1.8);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(1024, 1024);
    this.sunLight.shadow.camera.near = 0.5;
    this.sunLight.shadow.camera.far = 10;
    const d = 2.2;
    this.sunLight.shadow.camera.left = -d;
    this.sunLight.shadow.camera.right = d;
    this.sunLight.shadow.camera.top = d;
    this.sunLight.shadow.camera.bottom = -d;
    this.sunLight.shadow.bias = -0.0005;
    this.scene.add(this.sunLight);

    // Cool-pink sky fill
    const fill = new THREE.HemisphereLight(0xf3b0c4, 0x331620, 0.72);
    this.scene.add(fill);

    // Warm golden rim light behind bouquet for glowing petal edges
    this.rimLight = new THREE.SpotLight(0xffd08c, 2.5, 9, Math.PI * 0.35, 0.7, 1.2);
    this.rimLight.position.set(1.4, 2.7, -2.1);
    this.rimLight.target.position.set(0, 1.2, 0);
    this.scene.add(this.rimLight);
    this.scene.add(this.rimLight.target);

    // Soft warm bounce from table + gentle hero bud anticipation light
    const tableBounce = new THREE.PointLight(0xffa46b, 0.78, 4.5);
    tableBounce.position.set(0.25, 0.65, 1.0);
    this.scene.add(tableBounce);

    const budKey = new THREE.PointLight(0xffdfb0, 0.68, 2.6);
    budKey.position.set(0.25, 1.8, 0.95);
    this.scene.add(budKey);
  }

  buildEnvironment() {
    const skyTex = createSkyTexture();
    const skyPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(14, 9),
      new THREE.MeshBasicMaterial({ map: skyTex })
    );
    skyPlane.position.set(-2.2, 2.2, -5.2);
    this.scene.add(skyPlane);

    // Low glowing golden sun orb outside window
    const glowTex = createGlowSpriteTexture();
    this.sunOrb = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: glowTex,
        color: 0xffd79b,
        transparent: true,
        opacity: 0.9,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    this.sunOrb.position.set(-2.1, 2.25, -4.4);
    this.sunOrb.scale.set(3.2, 3.2, 1);
    this.scene.add(this.sunOrb);

    // Moving painterly cloud shapes
    this.clouds = [];
    for (let i = 0; i < 4; i++) {
      const sp = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: glowTex,
          color: i % 2 === 0 ? 0xf6b8a2 : 0xffe0b2,
          transparent: true,
          opacity: 0.24,
          depthWrite: false
        })
      );
      sp.position.set(-3.5 + i * 1.8, 2.4 + (i % 2) * 0.5, -4.6);
      sp.scale.set(3.4, 1.1, 1);
      this.scene.add(sp);
      this.clouds.push({ sp, speed: 0.04 + i * 0.012 });
    }

    // Distant drifting bokeh orbs
    this.bgBokeh = [];
    for (let i = 0; i < 14; i++) {
      const b = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: glowTex,
          color: i % 3 === 0 ? 0xffa8b8 : 0xffdf9e,
          transparent: true,
          opacity: 0.28 + Math.random() * 0.22,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        })
      );
      b.position.set((Math.random() - 0.5) * 6.5, 0.8 + Math.random() * 2.8, -3.8 - Math.random() * 1.1);
      const s = 0.28 + Math.random() * 0.45;
      b.scale.set(s, s, 1);
      this.scene.add(b);
      this.bgBokeh.push({ b, baseX: b.position.x, phase: Math.random() * 6.28 });
    }

    // Window frame & billowing sheer lace curtains centered behind bouquet for 9:16 portrait view
    const frameMat = new THREE.MeshStandardMaterial({ color: 0x3b231d, roughness: 0.72 });
    const postGeo = new THREE.BoxGeometry(0.12, 3.8, 0.14);
    const leftPost = new THREE.Mesh(postGeo, frameMat);
    leftPost.position.set(-1.35, 1.9, -2.55);
    const rightPost = new THREE.Mesh(postGeo, frameMat);
    rightPost.position.set(0.85, 1.9, -2.55);
    const sill = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.1, 0.26), frameMat);
    sill.position.set(-0.25, 0.12, -2.55);
    this.scene.add(leftPost, rightPost, sill);

    const laceTex = createLaceCurtainTexture();
    const curtainGeo = new THREE.PlaneGeometry(1.05, 3.4, 14, 22);
    const curtainMat = new THREE.MeshPhysicalMaterial({
      color: 0xfff3e0,
      map: laceTex,
      transparent: true,
      opacity: 0.58,
      roughness: 0.82,
      sheen: 0.7,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    curtainMat.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = this.sharedUniforms.uTime;
      shader.vertexShader = shader.vertexShader
        .replace("#include <common>", `#include <common>\nuniform float uTime;`)
        .replace(
          "#include <begin_vertex>",
          `#include <begin_vertex>
           float pinFactor = clamp(1.0 - (uv.y), 0.0, 1.0);
           transformed.z += sin(uTime * 1.35 + position.y * 1.6 + position.x * 2.2) * 0.14 * pinFactor;
           transformed.x += cos(uTime * 0.9 + position.y * 1.2) * 0.06 * pinFactor;`
        );
    };

    const curtainL = new THREE.Mesh(curtainGeo, curtainMat);
    curtainL.position.set(-0.82, 1.95, -2.36);
    curtainL.rotation.y = 0.16;
    const curtainR = new THREE.Mesh(curtainGeo, curtainMat);
    curtainR.position.set(0.32, 1.95, -2.36);
    curtainR.rotation.y = -0.14;
    this.scene.add(curtainL, curtainR);

    // Sun orb centered inside window view
    this.sunOrb.position.set(-0.45, 2.2, -4.4);

    // Volumetric-style golden sunbeam god-ray shafts
    const rayMat = new THREE.MeshBasicMaterial({
      color: 0xffd089,
      transparent: true,
      opacity: 0.055,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    for (let i = 0; i < 3; i++) {
      const ray = new THREE.Mesh(new THREE.ConeGeometry(0.9 + i * 0.3, 5.2, 16, 1, true), rayMat);
      ray.position.set(-0.7 + i * 0.35, 1.55, -0.75 + i * 0.25);
      ray.rotation.z = -0.62;
      ray.rotation.x = 0.36;
      this.scene.add(ray);
    }
  }

  buildTableAndProps() {
    // Vintage wooden table
    const woodTex = createWoodTexture();
    const table = new THREE.Mesh(
      new THREE.CylinderGeometry(3.4, 3.4, 0.14, 48),
      new THREE.MeshStandardMaterial({
        map: woodTex,
        roughness: 0.62,
        metalness: 0.04
      })
    );
    table.position.set(0, -0.07, 0);
    table.receiveShadow = true;
    this.scene.add(table);

    // Crocheted lace doily under vase
    const doily = new THREE.Mesh(
      new THREE.CircleGeometry(0.62, 48),
      new THREE.MeshStandardMaterial({
        map: createDoilyTexture(),
        transparent: true,
        roughness: 0.9,
        depthWrite: false
      })
    );
    doily.rotation.x = -Math.PI / 2;
    doily.position.set(0, 0.004, 0);
    doily.receiveShadow = true;
    this.scene.add(doily);

    // Cut-glass / milk-glass fluted vintage vase
    const vasePts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.24, 0.0),
      new THREE.Vector2(0.28, 0.14),
      new THREE.Vector2(0.21, 0.42),
      new THREE.Vector2(0.17, 0.68),
      new THREE.Vector2(0.25, 0.86),
      new THREE.Vector2(0.22, 0.88),
      new THREE.Vector2(0.15, 0.66),
      new THREE.Vector2(0.18, 0.12),
      new THREE.Vector2(0.0, 0.1)
    ];
    const vaseGeo = new THREE.LatheGeometry(vasePts, 28);
    // Add subtle vertical cut-glass fluting
    const vPos = vaseGeo.attributes.position;
    for (let i = 0; i < vPos.count; i++) {
      const vx = vPos.getX(i);
      const vz = vPos.getZ(i);
      const ang = Math.atan2(vz, vx);
      const r = Math.hypot(vx, vz);
      if (r > 0.05) {
        const flute = 1.0 + Math.sin(ang * 14) * 0.025;
        vPos.setX(i, vx * flute);
        vPos.setZ(i, vz * flute);
      }
    }
    vaseGeo.computeVertexNormals();

    const vaseMat = new THREE.MeshPhysicalMaterial({
      color: 0xf9eee2,
      roughness: 0.15,
      metalness: 0.0,
      transmission: 0.68,
      thickness: 0.4,
      ior: 1.48,
      clearcoat: 1.0,
      transparent: true,
      opacity: 0.86
    });
    const vase = new THREE.Mesh(vaseGeo, vaseMat);
    vase.castShadow = true;
    vase.receiveShadow = true;
    this.scene.add(vase);

    // Subtle water volume inside vase
    const water = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.18, 0.44, 24),
      new THREE.MeshPhysicalMaterial({
        color: 0xffe8d2,
        transparent: true,
        opacity: 0.25,
        roughness: 0.08
      })
    );
    water.position.y = 0.34;
    this.scene.add(water);

    // Vintage porcelain teacup + saucer with masala chai + rising steam
    const teaGroup = new THREE.Group();
    teaGroup.position.set(-0.48, 0.0, 0.52);
    const porcelainMat = new THREE.MeshPhysicalMaterial({
      color: 0xfbf0e2,
      roughness: 0.24,
      clearcoat: 0.85
    });
    const saucerPts = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(0.11, 0.005),
      new THREE.Vector2(0.17, 0.032),
      new THREE.Vector2(0.165, 0.038),
      new THREE.Vector2(0.09, 0.015),
      new THREE.Vector2(0, 0.012)
    ];
    const saucer = new THREE.Mesh(new THREE.LatheGeometry(saucerPts, 24), porcelainMat);
    saucer.castShadow = true;
    saucer.receiveShadow = true;
    teaGroup.add(saucer);

    const cupPts = [
      new THREE.Vector2(0, 0.015),
      new THREE.Vector2(0.06, 0.018),
      new THREE.Vector2(0.095, 0.11),
      new THREE.Vector2(0.105, 0.16),
      new THREE.Vector2(0.098, 0.16),
      new THREE.Vector2(0.085, 0.11),
      new THREE.Vector2(0.05, 0.03),
      new THREE.Vector2(0, 0.025)
    ];
    const cup = new THREE.Mesh(new THREE.LatheGeometry(cupPts, 24), porcelainMat);
    cup.castShadow = true;
    teaGroup.add(cup);

    const handle = new THREE.Mesh(
      new THREE.TorusGeometry(0.042, 0.009, 8, 16, Math.PI * 1.2),
      porcelainMat
    );
    handle.position.set(0.096, 0.095, 0);
    handle.rotation.z = -Math.PI * 0.55;
    teaGroup.add(handle);

    const chai = new THREE.Mesh(
      new THREE.CircleGeometry(0.09, 20),
      new THREE.MeshStandardMaterial({ color: 0xb97a49, roughness: 0.18 })
    );
    chai.rotation.x = -Math.PI / 2;
    chai.position.y = 0.135;
    teaGroup.add(chai);
    this.scene.add(teaGroup);

    // Rising steam wisps above teacup
    const glowTex = createGlowSpriteTexture();
    this.steamWisps = [];
    for (let i = 0; i < 6; i++) {
      const sp = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: glowTex,
          color: 0xfff1dc,
          transparent: true,
          opacity: 0.18,
          depthWrite: false
        })
      );
      sp.position.set(-0.48, 0.18 + i * 0.09, 0.52);
      sp.scale.set(0.13, 0.18, 1);
      this.scene.add(sp);
      this.steamWisps.push({ sp, offset: i / 6 });
    }

    // Real photo textures mapped onto 3D Polaroid cards on table & leaning on vase
    const loader = new THREE.TextureLoader();
    const polaroidSpecs = [
      {
        src: "assets/photos/stage-4-adult.jpg",
        pos: [0.27, 0.24, 0.28],
        rot: [-0.26, -0.35, -0.06] // Leaning against vase
      },
      {
        src: "assets/photos/stage-1-baby.jpg",
        pos: [0.48, 0.012, 0.56],
        rot: [-Math.PI / 2, 0, 0.28] // Resting on table
      },
      {
        src: "assets/photos/stage-3-teen.jpg",
        pos: [-0.34, 0.012, 0.78],
        rot: [-Math.PI / 2, 0, -0.22] // Resting on table
      }
    ];

    const paperMat = new THREE.MeshStandardMaterial({ color: 0xfaf0df, roughness: 0.75 });
    polaroidSpecs.forEach((spec) => {
      const tex = loader.load(spec.src);
      tex.colorSpace = THREE.SRGBColorSpace;
      const card = new THREE.Group();
      const base = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.49, 0.012), paperMat);
      base.castShadow = true;
      base.receiveShadow = true;
      card.add(base);

      const photo = new THREE.Mesh(
        new THREE.PlaneGeometry(0.35, 0.37),
        new THREE.MeshStandardMaterial({ map: tex, roughness: 0.62 })
      );
      photo.position.set(0, 0.036, 0.007);
      card.add(photo);

      card.position.set(...spec.pos);
      card.rotation.set(...spec.rot);
      card.userData = {
        homePos: new THREE.Vector3(...spec.pos),
        homeQuat: new THREE.Quaternion().setFromEuler(new THREE.Euler(...spec.rot)),
        isPolaroid: true
      };
      this.scene.add(card);
      this.polaroidMeshes.push(card);
    });
  }

  buildBouquet() {
    this.bouquetGroup = new THREE.Group();
    this.scene.add(this.bouquetGroup);

    const velvetBump = createVelvetBumpTexture();
    const leafTex = createLeafTexture();

    // Flower palette: cherry red, dusty pink, ivory, faded peach (golden-hour vintage palette)
    const flowerSpecs = [
      // Hero center cherry-red rose (starting bud focus!)
      { type: "rose", pos: [0.0, 1.48, 0.02], rot: [0.08, 0.0, 0.0], scale: 1.12, base: 0x520917, edge: 0xc81e3a, isHero: true },
      // Surrounding lush roses & peonies
      { type: "peony", pos: [-0.26, 1.38, 0.16], rot: [0.28, 0.4, 0.28], scale: 1.04, base: 0x9c3d52, edge: 0xf3c3cd },
      { type: "rose", pos: [0.28, 1.36, 0.14], rot: [0.24, -0.4, -0.26], scale: 1.02, base: 0xc2987e, edge: 0xfdf2e0 },
      { type: "rose", pos: [0.02, 1.24, 0.3], rot: [0.46, 0.2, -0.05], scale: 0.98, base: 0xb95346, edge: 0xf4baa4 },
      { type: "peony", pos: [-0.34, 1.18, -0.08], rot: [0.16, 0.8, 0.42], scale: 0.96, base: 0x620c1d, edge: 0xd92b48 },
      { type: "rose", pos: [0.36, 1.18, -0.09], rot: [0.18, -0.8, -0.4], scale: 0.96, base: 0xa6465c, edge: 0xf7cdd6 },
      { type: "rose", pos: [-0.15, 1.54, -0.22], rot: [-0.18, 0.3, 0.18], scale: 0.94, base: 0xd0a98e, edge: 0xfff5e4 },
      { type: "peony", pos: [0.18, 1.52, -0.2], rot: [-0.16, -0.2, -0.18], scale: 0.95, base: 0xbc5747, edge: 0xf7c2ab },
      { type: "rose", pos: [-0.24, 1.06, 0.28], rot: [0.55, 0.5, 0.3], scale: 0.86, base: 0x560a18, edge: 0xc9223e },
      { type: "rose", pos: [0.24, 1.06, 0.26], rot: [0.52, -0.5, -0.3], scale: 0.86, base: 0xa84b60, edge: 0xf6c9d2 }
    ];

    const stemMat = new THREE.MeshStandardMaterial({ color: 0x3b5c34, roughness: 0.65 });
    const dewMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.04,
      transmission: 0.92,
      ior: 1.33,
      clearcoat: 1.0,
      transparent: true,
      opacity: 0.88
    });
    const dewGeo = new THREE.SphereGeometry(0.011, 8, 8);

    // Shared petal geometries per color/type to minimize geometry memory
    const petalCache = new Map();

    flowerSpecs.forEach((spec, idx) => {
      const flowerWrap = new THREE.Group();
      flowerWrap.position.set(0, 0, 0);

      // Curved TubeGeometry stem reaching from inside the vase (y=0.18) up to flower base
      const endP = new THREE.Vector3(...spec.pos);
      const midP = new THREE.Vector3(endP.x * 0.45, endP.y * 0.58, endP.z * 0.45);
      const startP = new THREE.Vector3(-endP.x * 0.18, 0.16, -endP.z * 0.18);
      const curve = new THREE.CatmullRomCurve3([startP, midP, endP]);
      const stemMesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 10, 0.014, 6, false), stemMat);
      stemMesh.castShadow = true;
      flowerWrap.add(stemMesh);

      const headGroup = new THREE.Group();
      headGroup.position.copy(endP);
      headGroup.rotation.set(...spec.rot);
      headGroup.scale.setScalar(spec.scale);
      flowerWrap.add(headGroup);

      const phase = idx * 0.72;
      const cacheKey = `${spec.type}_${spec.base}_${spec.edge}`;
      let petalGeom = petalCache.get(cacheKey);
      if (!petalGeom) {
        const isPeony = spec.type === "peony";
        petalGeom = buildCurvedPetalGeometry(
          isPeony ? 0.19 : 0.17,
          isPeony ? 0.21 : 0.2,
          isPeony ? 0.055 : 0.045,
          isPeony ? 0.016 : 0.009,
          spec.base,
          spec.edge
        );
        petalCache.set(cacheKey, petalGeom);
      }

      const petalMat = new THREE.MeshPhysicalMaterial({
        vertexColors: true,
        roughness: 0.56,
        metalness: 0.0,
        sheen: 0.88,
        sheenRoughness: 0.5,
        sheenColor: new THREE.Color(spec.edge).lerp(new THREE.Color(0xffdca8), 0.35),
        bumpMap: velvetBump,
        bumpScale: 0.004,
        side: THREE.DoubleSide
      });
      injectBacklitSssAndSway(petalMat, this.sharedUniforms, phase, 0.014);

      const totalPetals = spec.type === "peony" ? 36 : 28;
      const goldenAngle = 2.3999632;
      const petals = [];

      for (let p = 0; p < totalPetals; p++) {
        const t = p / (totalPetals - 1); // 0 = tight center, 1 = outer ruffled edge
        const pivot = new THREE.Group();
        pivot.rotation.y = p * goldenAngle;

        const mesh = new THREE.Mesh(petalGeom, petalMat);
        mesh.castShadow = p > totalPetals * 0.45;
        mesh.receiveShadow = true;

        const s = 0.44 + t * 0.68;
        mesh.scale.set(s, s * (0.88 + t * 0.2), s);
        mesh.position.z = 0.01 + t * 0.045;
        mesh.position.y = -0.02 * t;

        const closedTilt = 0.14 + t * 0.28; // Bud closed state
        const openTilt = 0.26 + Math.pow(t, 0.85) * 1.12; // Full lush bloom
        mesh.rotation.x = closedTilt;

        // Add tiny dewdrops on a couple outer petals
        if (idx < 3 && (p === totalPetals - 3 || p === totalPetals - 7)) {
          const drop = new THREE.Mesh(dewGeo, dewMat);
          drop.position.set(0.02 * (p % 2 ? 1 : -1), 0.12, 0.025);
          mesh.add(drop);
        }

        pivot.add(mesh);
        headGroup.add(pivot);
        petals.push({ mesh, closedTilt, openTilt, layerT: t });
      }

      // Clickable invisible hit sphere for easy tap interaction
      const hitMesh = new THREE.Mesh(
        new THREE.SphereGeometry(0.18, 8, 8),
        new THREE.MeshBasicMaterial({ visible: false })
      );
      hitMesh.userData = { flowerIndex: idx };
      headGroup.add(hitMesh);

      this.bouquetGroup.add(flowerWrap);
      this.flowers.push({
        wrap: flowerWrap,
        head: headGroup,
        petals,
        baseScale: spec.scale,
        basePos: endP.clone(),
        baseRot: new THREE.Euler(...spec.rot),
        phase,
        isHero: Boolean(spec.isHero),
        bloomProgress: 0,
        wiggleTime: 0,
        staggerDelay: spec.isHero ? 0.0 : 0.25 + idx * 0.12
      });
    });

    // Instanced Veined Eucalyptus & Rose Leaves (48 leaves)
    const leafGeo = buildLeafGeometry();
    const leafMat = new THREE.MeshPhysicalMaterial({
      map: leafTex,
      roughness: 0.45,
      sheen: 0.4,
      side: THREE.DoubleSide
    });
    injectBacklitSssAndSway(leafMat, this.sharedUniforms, 1.1, 0.025);

    this.leafCount = 42;
    this.leafInst = new THREE.InstancedMesh(leafGeo, leafMat, this.leafCount);
    this.leafInst.castShadow = true;
    this.leafData = [];
    const dummy = new THREE.Object3D();
    for (let i = 0; i < this.leafCount; i++) {
      const a = (i / this.leafCount) * Math.PI * 2 + (i % 3) * 0.4;
      const rad = 0.18 + (i % 4) * 0.085;
      const y = 0.88 + (i % 4) * 0.12;
      const pos = new THREE.Vector3(Math.cos(a) * rad, y, Math.sin(a) * rad);
      const rot = new THREE.Euler(0.75 + (i % 3) * 0.2, a + Math.PI * 0.5, (i % 2 ? 1 : -1) * 0.22);
      const scale = 0.78 + (i % 3) * 0.2;
      this.leafData.push({ pos, rot, scale });
      dummy.position.copy(pos);
      dummy.rotation.copy(rot);
      dummy.scale.setScalar(0.01); // Unfurls during reveal
      dummy.updateMatrix();
      this.leafInst.setMatrixAt(i, dummy.matrix);
    }
    this.bouquetGroup.add(this.leafInst);

    // Instanced Baby's Breath (150 delicate pinpoint ivory blossoms)
    const bbGeo = new THREE.IcosahedronGeometry(0.0085, 1);
    const bbMat = new THREE.MeshStandardMaterial({
      color: 0xfbf2e4,
      roughness: 0.58
    });
    this.bbCount = 150;
    this.bbInst = new THREE.InstancedMesh(bbGeo, bbMat, this.bbCount);
    this.bbData = [];
    for (let i = 0; i < this.bbCount; i++) {
      const a = Math.random() * Math.PI * 2;
      const rad = 0.18 + Math.random() * 0.34;
      const y = 1.02 + Math.random() * 0.54;
      const pos = new THREE.Vector3(Math.cos(a) * rad, y, Math.sin(a) * rad);
      const scale = 0.65 + Math.random() * 0.65;
      this.bbData.push({ pos, scale, phase: Math.random() * 6.28 });
      dummy.position.copy(pos);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.setScalar(0.01);
      dummy.updateMatrix();
      this.bbInst.setMatrixAt(i, dummy.matrix);
    }
    this.bouquetGroup.add(this.bbInst);

    // Two gentle low-poly fluttering butterflies
    this.butterflies = [];
    const wingGeo = new THREE.BufferGeometry();
    wingGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(
        new Float32Array([0, 0, 0.02, 0.06, 0.03, 0.04, 0.05, 0.01, -0.04, 0, 0, -0.02]),
        3
      )
    );
    wingGeo.setIndex([0, 1, 2, 0, 2, 3]);
    wingGeo.computeVertexNormals();
    const wingMat = new THREE.MeshStandardMaterial({
      color: 0xffd594,
      emissive: 0x70341a,
      emissiveIntensity: 0.3,
      side: THREE.DoubleSide
    });
    for (let i = 0; i < 2; i++) {
      const bf = new THREE.Group();
      const wR = new THREE.Mesh(wingGeo, wingMat);
      const wL = new THREE.Mesh(wingGeo, wingMat);
      wL.scale.x = -1;
      bf.add(wR, wL);
      bf.position.set(i === 0 ? -0.35 : 0.42, 1.72, 0.25);
      this.scene.add(bf);
      this.butterflies.push({ bf, wR, wL, phase: i * 3.1 });
    }
  }

  buildParticlesAndAtmosphere() {
    // 1. Dust motes & glowing pollen in sunbeam
    const moteCount = 95;
    const motePos = new Float32Array(moteCount * 3);
    for (let i = 0; i < moteCount; i++) {
      motePos[i * 3] = (Math.random() - 0.5) * 2.8;
      motePos[i * 3 + 1] = 0.2 + Math.random() * 2.4;
      motePos[i * 3 + 2] = (Math.random() - 0.5) * 2.4;
    }
    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute("position", new THREE.BufferAttribute(motePos, 3));
    const moteMat = new THREE.PointsMaterial({
      map: createGlowSpriteTexture(),
      color: 0xffe2a8,
      size: 0.048,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    this.dustPoints = new THREE.Points(moteGeo, moteMat);
    this.scene.add(this.dustPoints);

    // 2. Instanced 3D Falling Rose Petals (55 petals, land & rest on table)
    const fallPetalGeo = buildCurvedPetalGeometry(0.055, 0.068, 0.015, 0.004, 0x8f1a30, 0xf2b5c4);
    const fallPetalMat = new THREE.MeshPhysicalMaterial({
      vertexColors: true,
      roughness: 0.6,
      sheen: 0.7,
      side: THREE.DoubleSide
    });
    this.petalCount = 55;
    this.fallingPetals = new THREE.InstancedMesh(fallPetalGeo, fallPetalMat, this.petalCount);
    this.fallingPetals.castShadow = true;
    this.petalStates = [];
    for (let i = 0; i < this.petalCount; i++) {
      const restingOnTable = i < 10;
      this.petalStates.push({
        pos: new THREE.Vector3(
          (Math.random() - 0.5) * 1.45,
          restingOnTable ? 0.014 : 1.0 + Math.random() * 1.4,
          (Math.random() - 0.5) * 1.35
        ),
        vel: new THREE.Vector3(0, -0.18 - Math.random() * 0.16, 0),
        rot: new THREE.Euler(
          restingOnTable ? -Math.PI * 0.48 : Math.random() * 6,
          Math.random() * 6,
          Math.random() * 6
        ),
        rotVel: new THREE.Vector3(
          (Math.random() - 0.5) * 1.8,
          (Math.random() - 0.5) * 2.1,
          (Math.random() - 0.5) * 1.6
        ),
        phase: Math.random() * 6.28,
        scale: 0.75 + Math.random() * 0.55,
        resting: restingOnTable,
        restTimer: restingOnTable ? 4 + Math.random() * 8 : 0
      });
    }
    this.scene.add(this.fallingPetals);

    // 3. Burst ring & anticipation sparkles
    this.burstRing = new THREE.Mesh(
      new THREE.RingGeometry(0.04, 0.08, 32),
      new THREE.MeshBasicMaterial({
        color: 0xffe0a0,
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    this.burstRing.position.set(0, 1.48, 0.04);
    this.scene.add(this.burstRing);
    this.burstRingAge = -1;
  }

  setupPostProcessing(width, height) {
    this.composer = new EffectComposer(this.renderer);
    this.renderPass = new RenderPass(this.scene, this.camera);
    this.composer.addPass(this.renderPass);

    this.bloomPass = new UnrealBloomPass(
      new THREE.Vector2(Math.floor(width * 0.5), Math.floor(height * 0.5)),
      0.24, // warm subtle halation without washing out petals
      0.55,
      0.86
    );
    this.composer.addPass(this.bloomPass);

    // Tone-map HDR + Bloom cleanly into sRGB before applying 16mm Vintage Film Grade
    this.outputPass = new OutputPass();
    this.composer.addPass(this.outputPass);

    this.filmPass = new ShaderPass(VintageFilmShader);
    this.filmPass.uniforms.uReducedMotion.value = this.reducedMotion ? 1.0 : 0.0;
    this.composer.addPass(this.filmPass);
  }

  setupInteractions() {
    const raycaster = new THREE.Raycaster();
    const ptr = new THREE.Vector2();
    let downX = 0;
    let downY = 0;

    this.renderer.domElement.addEventListener("pointerdown", (e) => {
      downX = e.clientX;
      downY = e.clientY;
    });

    this.renderer.domElement.addEventListener("pointerup", (e) => {
      if (!this.isRevealed) return;
      if (Math.hypot(e.clientX - downX, e.clientY - downY) > 10) return; // Was a drag/orbit

      const rect = this.renderer.domElement.getBoundingClientRect();
      ptr.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      ptr.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(ptr, this.camera);

      // Check polaroids first
      const polHits = raycaster.intersectObjects(this.polaroidMeshes, true);
      if (polHits.length > 0) {
        let obj = polHits[0].object;
        while (obj && !obj.userData.isPolaroid) obj = obj.parent;
        if (obj) {
          this.activePolaroid = this.activePolaroid === obj ? null : obj;
          this.polaroidTimer = 3.2;
          return;
        }
      }

      // Check flowers -> wiggle + burst petals!
      const flHits = raycaster.intersectObjects(this.flowers.map((f) => f.head), true);
      if (flHits.length > 0) {
        let obj = flHits[0].object;
        while (obj && obj.userData.flowerIndex == null) obj = obj.parent;
        if (obj && obj.userData.flowerIndex != null) {
          const fl = this.flowers[obj.userData.flowerIndex];
          fl.wiggleTime = 1.0;
          this.spawnPetalBurst(fl.basePos, 8);
        }
      } else {
        // Gentle tap anywhere releases a small petal shower
        this.spawnPetalBurst(new THREE.Vector3(0, 1.45, 0.1), 5);
      }
    });
  }

  spawnPetalBurst(origin, count) {
    let spawned = 0;
    for (let i = 0; i < this.petalStates.length && spawned < count; i++) {
      const p = this.petalStates[i];
      if (p.resting || p.pos.y < 0.35) {
        p.resting = false;
        p.pos.copy(origin).add(new THREE.Vector3((Math.random() - 0.5) * 0.25, 0.05, (Math.random() - 0.5) * 0.25));
        p.vel.set((Math.random() - 0.5) * 0.75, 0.28 + Math.random() * 0.35, (Math.random() - 0.5) * 0.75);
        spawned++;
      }
    }
  }

  setHoldProgress(p) {
    this.holdAmount = Math.max(0, Math.min(1, p));
  }

  triggerBloomReveal() {
    if (this.revealStarted) return;
    this.revealStarted = true;
    this.revealElapsed = 0;
    this.burstRingAge = 0;
    this.spawnPetalBurst(new THREE.Vector3(0, 1.48, 0.05), 14);
  }

  resetToBud() {
    this.isRevealed = false;
    this.revealStarted = false;
    this.revealElapsed = 0;
    this.textShown = false;
    this.holdAmount = 0;
    this.activePolaroid = null;
    this.controls.enabled = false;
    this.camera.position.set(0.12, 1.56, 0.88);
    this.controls.target.set(0, 1.48, 0.02);
    this.camera.lookAt(0, 1.48, 0.02);
    this.flowers.forEach((f) => {
      f.bloomProgress = 0;
      f.petals.forEach((pt) => (pt.mesh.rotation.x = pt.closedTilt));
    });
  }

  setPaused(p) {
    this.paused = p;
    if (!p) this.clock.getDelta();
  }

  onResize() {
    if (!this.renderer || this.disposed) return;
    const width = this.mountEl.clientWidth || 390;
    const height = this.mountEl.clientHeight || 844;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
    if (this.composer) this.composer.setSize(width, height);
  }

  getMetrics() {
    return {
      avgFps: Math.round(this.avgFps),
      qualityTier: this.qualityTier,
      triangles: this.sceneTriangles || this.renderer?.info?.render?.triangles || 0,
      isRevealed: this.isRevealed
    };
  }

  loop() {
    if (this.disposed) return;
    this.rafId = requestAnimationFrame(() => this.loop());
    if (this.paused) return;

    const dt = Math.min(0.05, this.clock.getDelta());
    const t = this.clock.elapsedTime;
    this.sharedUniforms.uTime.value = t;
    if (this.filmPass) this.filmPass.uniforms.uTime.value = t;

    // Adaptive FPS Monitor (first 2.5s + rolling)
    if (dt > 0.001) {
      const fps = 1 / dt;
      this.fpsSamples.push(fps);
      if (this.fpsSamples.length > 45) this.fpsSamples.shift();
      this.avgFps = this.fpsSamples.reduce((a, b) => a + b, 0) / this.fpsSamples.length;

      if (!this.fpsEvaluated && t > 2.4 && this.fpsSamples.length >= 25) {
        this.fpsEvaluated = true;
        if (this.avgFps < 40 && this.qualityTier === 2) {
          this.qualityTier = 1;
          this.bloomPass.enabled = false;
          this.renderer.setPixelRatio(1.25);
        }
      } else if (this.fpsEvaluated && this.avgFps < 32 && this.qualityTier === 1) {
        this.qualityTier = 0;
        this.renderer.setPixelRatio(1.0);
      }
    }

    // 1. Hold-to-Bloom Anticipation on Hero Bud
    if (!this.revealStarted && this.flowers[0]) {
      const hero = this.flowers[0];
      const swell = 1.0 + this.holdAmount * 0.16;
      const tremble = this.holdAmount > 0.05 ? Math.sin(t * 36) * 0.015 * this.holdAmount : 0;
      hero.head.scale.set(
        hero.baseScale * (swell + tremble),
        hero.baseScale * (swell - tremble * 0.6),
        hero.baseScale * swell
      );
      this.sunLight.intensity = 3.1 + this.holdAmount * 1.4;
      this.sunOrb.scale.setScalar(3.2 + this.holdAmount * 0.8);
    }

    // 2. Reveal Burst, Staggered Flower Cascade & Camera Crane/Dolly (12-14s)
    if (this.revealStarted) {
      this.revealElapsed += dt;
      const rT = this.revealElapsed;

      // Release flash ring
      if (this.burstRingAge >= 0) {
        this.burstRingAge += dt;
        const p = Math.min(1, this.burstRingAge / 0.9);
        this.burstRing.scale.setScalar(1 + p * 18);
        this.burstRing.material.opacity = (1 - p) * 0.85;
        if (p >= 1) this.burstRingAge = -1;
      }

      // Leaves & Baby's Breath unfurl smoothly
      const foliageGrowth = Math.min(1, Math.max(0, (rT - 0.15) / 2.2));
      const fEase = 1 - Math.pow(1 - foliageGrowth, 3);
      const dummy = new THREE.Object3D();
      for (let i = 0; i < this.leafCount; i++) {
        const ld = this.leafData[i];
        dummy.position.copy(ld.pos);
        dummy.rotation.copy(ld.rot);
        dummy.scale.setScalar(Math.max(0.01, ld.scale * fEase));
        dummy.updateMatrix();
        this.leafInst.setMatrixAt(i, dummy.matrix);
      }
      this.leafInst.instanceMatrix.needsUpdate = true;

      for (let i = 0; i < this.bbCount; i++) {
        const bd = this.bbData[i];
        dummy.position.copy(bd.pos);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.setScalar(Math.max(0.01, bd.scale * fEase));
        dummy.updateMatrix();
        this.bbInst.setMatrixAt(i, dummy.matrix);
      }
      this.bbInst.instanceMatrix.needsUpdate = true;

      // Staggered Flower-by-Flower Bloom Cascade with Overshoot
      this.flowers.forEach((f) => {
        const localT = Math.max(0, rT - f.staggerDelay);
        const raw = Math.min(1, localT / 1.8);
        // Overshoot spring curve
        const overshoot = raw === 0 ? 0 : raw === 1 ? 1 : 1 - Math.pow(2, -8 * raw) * Math.cos(raw * Math.PI * 2.2);
        f.bloomProgress = overshoot;

        // Squash-stretch on pop open
        const popSquash = localT > 0 && localT < 0.7 ? 1 + Math.sin((localT / 0.7) * Math.PI) * 0.14 : 1;
        f.head.scale.set(f.baseScale * popSquash, f.baseScale * (2 - popSquash), f.baseScale * popSquash);

        f.petals.forEach((pt) => {
          const layerDelay = pt.layerT * 0.35;
          const pProg = Math.min(1, Math.max(0, (overshoot - layerDelay) / (1 - layerDelay)));
          pt.mesh.rotation.x = THREE.MathUtils.lerp(pt.closedTilt, pt.openTilt, pProg);
        });
      });

      // Cinematic Crane & Dolly Camera Move (0..8.5s)
      if (!this.isRevealed) {
        const camP = Math.min(1, rT / 8.5);
        const camEase = camP < 0.5 ? 4 * camP * camP * camP : 1 - Math.pow(-2 * camP + 2, 3) / 2;

        const startCam = new THREE.Vector3(0.14, 1.56, 0.96);
        const midCam = new THREE.Vector3(-0.62, 2.05, 2.25); // Glides past lace curtain & rays
        const endCam = new THREE.Vector3(0.16, 1.74, 3.55);
        const camCurve = new THREE.QuadraticBezierCurve3(startCam, midCam, endCam);
        this.camera.position.copy(camCurve.getPoint(camEase));

        const lookStart = new THREE.Vector3(0, 1.48, 0);
        const lookEnd = new THREE.Vector3(0, 0.88, 0.08);
        this.controls.target.lerpVectors(lookStart, lookEnd, camEase);
        this.camera.lookAt(this.controls.target);

        if (camP >= 1) {
          this.isRevealed = true;
          this.controls.enabled = true;
          this.controls.update();
        }
      }

      if (!this.textShown && rT >= 8.8) {
        this.textShown = true;
        this.callbacks.onRevealSettled?.();
      }
    }

    // 3. Living Bouquet Breathing, Wiggle & Gentle Orbit
    const motionScale = this.reducedMotion ? 0.2 : 1.0;
    this.bouquetGroup.scale.setScalar(1.0 + Math.sin(t * 0.9) * 0.009 * motionScale);

    this.flowers.forEach((f) => {
      let wiggle = 0;
      if (f.wiggleTime > 0) {
        f.wiggleTime = Math.max(0, f.wiggleTime - dt * 1.4);
        wiggle = Math.sin(f.wiggleTime * Math.PI * 6) * 0.14 * f.wiggleTime;
      }
      f.head.rotation.z = f.baseRot.z + Math.sin(t * 1.15 + f.phase) * 0.03 * motionScale + wiggle;
      f.head.rotation.x = f.baseRot.x + Math.cos(t * 0.95 + f.phase) * 0.024 * motionScale;
    });

    // 4. Clouds, Bokeh, Steam, Butterflies, Dust & Falling 3D Petals
    this.clouds.forEach((c) => {
      c.sp.position.x += c.speed * dt * motionScale;
      if (c.sp.position.x > 4.2) c.sp.position.x = -4.2;
    });
    this.bgBokeh.forEach((bk) => {
      bk.b.position.x = bk.baseX + Math.sin(t * 0.28 + bk.phase) * 0.22 * motionScale;
    });
    this.steamWisps.forEach((st) => {
      const p = (t * 0.28 + st.offset) % 1;
      st.sp.position.y = 0.16 + p * 0.58;
      st.sp.position.x = -0.48 + Math.sin(p * 6 + st.offset * 6) * 0.045;
      st.sp.material.opacity = Math.sin(p * Math.PI) * 0.2;
      st.sp.scale.setScalar(0.11 + p * 0.12);
    });
    this.butterflies.forEach((b, idx) => {
      const a = t * 0.75 + b.phase;
      b.bf.position.x = Math.cos(a) * (0.48 + idx * 0.16);
      b.bf.position.z = Math.sin(a) * (0.45 + idx * 0.12);
      b.bf.position.y = 1.65 + Math.sin(a * 2.2) * 0.14;
      b.bf.rotation.y = -a;
      const flap = Math.sin(t * 15 + b.phase) * 0.85;
      b.wR.rotation.z = flap;
      b.wL.rotation.z = -flap;
    });

    this.dustPoints.rotation.y = t * 0.025 * motionScale;

    // Falling 3D petals
    const dummyP = new THREE.Object3D();
    for (let i = 0; i < this.petalCount; i++) {
      const p = this.petalStates[i];
      if (!p.resting) {
        const windX = Math.sin(t * 1.1 + p.phase) * 0.18 * motionScale;
        const windZ = Math.cos(t * 0.85 + p.phase) * 0.12 * motionScale;
        p.pos.x += (p.vel.x + windX) * dt;
        p.pos.y += p.vel.y * dt;
        p.pos.z += (p.vel.z + windZ) * dt;
        p.vel.x *= 0.96;
        p.vel.z *= 0.96;
        p.vel.y = Math.max(p.vel.y - 0.12 * dt, -0.26);

        p.rot.x += p.rotVel.x * dt;
        p.rot.y += p.rotVel.y * dt;
        p.rot.z += p.rotVel.z * dt;

        if (p.pos.y <= 0.015) {
          p.pos.y = 0.015;
          p.rot.x = -Math.PI * 0.48;
          p.rot.z = 0;
          p.resting = true;
          p.restTimer = 5 + Math.random() * 7;
        }
      } else {
        p.restTimer -= dt;
        if (p.restTimer <= 0 && !this.reducedMotion) {
          p.resting = false;
          p.pos.set((Math.random() - 0.5) * 0.9, 1.35 + Math.random() * 0.55, (Math.random() - 0.5) * 0.85);
          p.vel.set(0, -0.15 - Math.random() * 0.12, 0);
        }
      }
      dummyP.position.copy(p.pos);
      dummyP.rotation.copy(p.rot);
      dummyP.scale.setScalar(p.scale);
      dummyP.updateMatrix();
      this.fallingPetals.setMatrixAt(i, dummyP.matrix);
    }
    this.fallingPetals.instanceMatrix.needsUpdate = true;

    // 5. Polaroid Inspect Spring Animation
    this.polaroidMeshes.forEach((card) => {
      if (card === this.activePolaroid) {
        const forwardPos = new THREE.Vector3(0, -0.05, -1.15).applyQuaternion(this.camera.quaternion).add(this.camera.position);
        card.position.lerp(forwardPos, 0.12);
        card.quaternion.slerp(this.camera.quaternion, 0.12);
      } else {
        card.position.lerp(card.userData.homePos, 0.1);
        card.quaternion.slerp(card.userData.homeQuat, 0.1);
      }
    });
    if (this.activePolaroid) {
      this.polaroidTimer -= dt;
      if (this.polaroidTimer <= 0) this.activePolaroid = null;
    }

    if (this.controls.enabled) {
      this.controls.update();
    }

    if (this.qualityTier > 0 && this.composer) {
      this.composer.render();
    } else {
      this.renderer.render(this.scene, this.camera);
    }
    if (!this.sceneTriangles) {
      let tris = 0;
      this.scene.traverse((o) => {
        if (o.isMesh && o.geometry) {
          const g = o.geometry;
          const base = g.index ? g.index.count / 3 : g.attributes.position.count / 3;
          tris += base * (o.isInstancedMesh ? o.count : 1);
        }
      });
      this.sceneTriangles = Math.round(tris);
    }
  }

  dispose() {
    this.disposed = true;
    cancelAnimationFrame(this.rafId);
    this.controls?.dispose();
    this.composer?.dispose();
    this.renderer?.dispose();
  }
}
