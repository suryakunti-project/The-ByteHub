import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

function createRoundedRectShape(width, height, radius) {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + radius);
  shape.lineTo(x + width, y + height - radius);
  shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  shape.lineTo(x + radius, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);
  return shape;
}

function createGlowTexture(innerColor, midColor, outerColor = 'rgba(0,0,0,0)') {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(128, 128, 4, 128, 128, 128);
  grad.addColorStop(0, innerColor);
  grad.addColorStop(0.32, midColor);
  grad.addColorStop(1, outerColor);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function createGlassBackdropTexture() {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.clearRect(0, 0, size, size);

  // Clip cleanly inside the rounded glass panel silhouette
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(14, 14, size - 28, size - 28, 146);
  ctx.clip();

  // Subtle internal glass sheen & atmospheric blue tint (NO logo drawn here)
  const bgGrad = ctx.createLinearGradient(0, 0, size, size);
  bgGrad.addColorStop(0, 'rgba(30, 145, 255, 0.22)');
  bgGrad.addColorStop(0.45, 'rgba(4, 24, 54, 0.16)');
  bgGrad.addColorStop(1, 'rgba(0, 166, 255, 0.28)');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, size, size);

  // Diagonal glass reflection streak
  ctx.save();
  ctx.translate(size * 0.18, -size * 0.12);
  ctx.rotate(0.55);
  const streak = ctx.createLinearGradient(0, 0, 0, 200);
  streak.addColorStop(0, 'rgba(200, 240, 255, 0)');
  streak.addColorStop(0.5, 'rgba(180, 232, 255, 0.18)');
  streak.addColorStop(1, 'rgba(200, 240, 255, 0)');
  ctx.fillStyle = streak;
  ctx.fillRect(-100, 0, 1600, 200);
  ctx.restore();

  // Soft electric-blue ambient halo behind where the original logo floats
  const radial = ctx.createRadialGradient(size * 0.5, size * 0.5, 20, size * 0.5, size * 0.5, 410);
  radial.addColorStop(0, 'rgba(7, 139, 255, 0.34)');
  radial.addColorStop(0.55, 'rgba(0, 166, 255, 0.1)');
  radial.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = radial;
  ctx.fillRect(0, 0, size, size);

  // Subtle inner hairline frame
  ctx.strokeStyle = 'rgba(140, 218, 255, 0.24)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(54, 54, size - 108, size - 108, 128);
  ctx.stroke();

  // Small futuristic corner brackets
  ctx.fillStyle = 'rgba(0, 166, 255, 0.48)';
  ctx.fillRect(108, 108, 18, 4);
  ctx.fillRect(108, 108, 4, 18);
  ctx.fillRect(size - 126, size - 112, 18, 4);
  ctx.fillRect(size - 112, size - 126, 4, 18);

  ctx.restore();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}

function createStudioEnvironment(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x02060f);

  const panelGeo = new THREE.PlaneGeometry(10, 6);
  const brightBlue = new THREE.MeshBasicMaterial({ color: new THREE.Color(0x149bff).multiplyScalar(2.4), side: THREE.DoubleSide });
  const softCyan = new THREE.MeshBasicMaterial({ color: new THREE.Color(0x7ad7ff).multiplyScalar(1.9), side: THREE.DoubleSide });
  const deepBlue = new THREE.MeshBasicMaterial({ color: new THREE.Color(0x0648a0).multiplyScalar(2.0), side: THREE.DoubleSide });

  const left = new THREE.Mesh(panelGeo, brightBlue);
  left.position.set(-7, 3, 2);
  left.lookAt(0, 0, 0);
  envScene.add(left);

  const top = new THREE.Mesh(panelGeo, softCyan);
  top.position.set(1, 7, 3);
  top.lookAt(0, 0, 0);
  envScene.add(top);

  const right = new THREE.Mesh(panelGeo, deepBlue);
  right.position.set(7, -1, 4);
  right.lookAt(0, 0, 0);
  envScene.add(right);

  const back = new THREE.Mesh(new THREE.PlaneGeometry(12, 8), brightBlue);
  back.position.set(0, 2, -8);
  back.lookAt(0, 0, 0);
  envScene.add(back);

  const envRT = pmrem.fromScene(envScene, 0.04);
  pmrem.dispose();
  return envRT;
}

function createMetallicPlatformTexture() {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const cx = size / 2;
  const cy = size / 2;

  const base = ctx.createRadialGradient(cx, cy, 8, cx, cy, cx);
  base.addColorStop(0, '#0F4B8A');
  base.addColorStop(0.28, '#082A52');
  base.addColorStop(0.55, '#041326');
  base.addColorStop(0.84, '#071D36');
  base.addColorStop(1, '#020912');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, size, size);

  // Brushed concentric metallic rings
  for (let r = 18; r < cx; r += 8) {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle = r % 32 === 0 ? 'rgba(62, 178, 255, 0.25)' : 'rgba(120, 185, 235, 0.05)';
    ctx.lineWidth = r % 32 === 0 ? 2 : 1;
    ctx.stroke();
  }

  // Subtle radial tick segments
  for (let a = 0; a < 36; a++) {
    const angle = (a / 36) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(angle) * 126, cy + Math.sin(angle) * 126);
    ctx.lineTo(cx + Math.cos(angle) * 204, cy + Math.sin(angle) * 204);
    ctx.strokeStyle = 'rgba(0, 166, 255, 0.14)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export default function ByteHub3DScene() {
  const containerRef = useRef(null);
  const [webglError, setWebglError] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglError(true);
      return undefined;
    }

    const width = Math.max(container.clientWidth, 320);
    const height = Math.max(container.clientHeight, 320);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const envRT = createStudioEnvironment(renderer);
    scene.environment = envRT.texture;

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    const updateCameraFit = (w, h) => {
      const aspect = Math.max(w / Math.max(h, 1), 0.55);
      const fitScale = Math.max(1, 1.05 / aspect);
      camera.aspect = aspect;
      camera.position.set(0, 1.48, 11.4 * fitScale);
      camera.lookAt(0, 0.08, 0);
      camera.updateProjectionMatrix();
    };
    updateCameraFit(width, height);

    // Cinema Lighting Rig
    const ambient = new THREE.AmbientLight(0x163866, 1.6);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xd9f2ff, 2.2);
    keyLight.position.set(-4, 6, 7);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x078bff, 3.0);
    rimLight.position.set(6, 3, -5);
    scene.add(rimLight);

    const coreLight = new THREE.PointLight(0x00a6ff, 12, 16, 1.5);
    coreLight.position.set(0, 0.6, 1.2);
    scene.add(coreLight);

    const platformLight = new THREE.PointLight(0x078bff, 10, 10, 1.6);
    platformLight.position.set(0, -1.65, 0.8);
    scene.add(platformLight);

    // Master stage group (follows mouse parallax gently)
    const masterGroup = new THREE.Group();
    masterGroup.position.set(0, -0.1, 0);
    scene.add(masterGroup);

    // Shared textures (single source of truth: /bytehub-logo.png)
    const glassBackdropTex = createGlassBackdropTexture();
    const textureLoader = new THREE.TextureLoader();
    const exactLogoTex = textureLoader.load('/bytehub-logo.png');
    exactLogoTex.colorSpace = THREE.SRGBColorSpace;
    exactLogoTex.anisotropy = renderer.capabilities.getMaxAnisotropy();
    const glowSpriteTex = createGlowTexture(
      'rgba(180, 232, 255, 0.95)',
      'rgba(7, 139, 255, 0.42)',
      'rgba(7, 139, 255, 0)'
    );
    const floorGlowTex = createGlowTexture(
      'rgba(0, 166, 255, 0.68)',
      'rgba(7, 139, 255, 0.24)',
      'rgba(2, 4, 10, 0)'
    );
    const platformTopTex = createMetallicPlatformTexture();

    // 1. Back atmospheric halo sprite behind the glass panel
    const backHalo = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: glowSpriteTex,
        color: 0x078bff,
        transparent: true,
        opacity: 0.65,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    backHalo.scale.set(7.2, 7.2, 1);
    backHalo.position.set(0, 0.55, -1.2);
    masterGroup.add(backHalo);

    // 2. Floating Transparent Glass Square Panel Group
    const panelGroup = new THREE.Group();
    panelGroup.position.set(0, 0.62, 0);
    panelGroup.rotation.set(0.05, -0.18, 0.08);
    masterGroup.add(panelGroup);

    const panelSize = 2.86;
    const panelRadius = 0.42;
    const panelDepth = 0.2;
    const roundedShape = createRoundedRectShape(panelSize, panelSize, panelRadius);

    // Beveled glass slab
    const glassGeo = new THREE.ExtrudeGeometry(roundedShape, {
      depth: panelDepth,
      bevelEnabled: true,
      bevelSegments: 5,
      steps: 1,
      bevelSize: 0.055,
      bevelThickness: 0.055,
    });
    glassGeo.center();

    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x0b3669,
      metalness: 0.22,
      roughness: 0.1,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      reflectivity: 1.0,
      transparent: true,
      opacity: 0.64,
      envMapIntensity: 2.0,
    });
    const glassMesh = new THREE.Mesh(glassGeo, glassMat);
    panelGroup.add(glassMesh);

    // Glowing dark-glass backing sheet to give depth inside slab
    const innerPlaneGeo = new THREE.ShapeGeometry(createRoundedRectShape(panelSize - 0.08, panelSize - 0.08, panelRadius - 0.03));
    const innerBackMat = new THREE.MeshBasicMaterial({
      color: 0x031126,
      transparent: true,
      opacity: 0.72,
      side: THREE.DoubleSide,
    });
    const innerBack = new THREE.Mesh(innerPlaneGeo, innerBackMat);
    innerBack.position.z = -0.02;
    panelGroup.add(innerBack);

    // Glass sheen & ambient frame texture (front & back)
    const faceGeo = new THREE.PlaneGeometry(panelSize - 0.06, panelSize - 0.06);
    const faceMat = new THREE.MeshBasicMaterial({
      map: glassBackdropTex,
      transparent: true,
      opacity: 1,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const faceFront = new THREE.Mesh(faceGeo, faceMat);
    faceFront.position.z = panelDepth / 2 + 0.058;
    panelGroup.add(faceFront);

    const faceBack = new THREE.Mesh(faceGeo, faceMat.clone());
    faceBack.position.z = -(panelDepth / 2 + 0.058);
    faceBack.rotation.y = Math.PI;
    faceBack.material.opacity = 0.55;
    panelGroup.add(faceBack);

    // EXACT ORIGINAL BYTEHUB LOGO placed prominently on the floating glass panel
    // Original aspect ratio of public/bytehub-logo.png is 685x485 (1.41237)
    const logoWidth = 2.28;
    const logoHeight = logoWidth / (685 / 485);
    const logoPlaneGeo = new THREE.PlaneGeometry(logoWidth, logoHeight);

    const logoFrontMat = new THREE.MeshBasicMaterial({
      map: exactLogoTex,
      transparent: true,
      opacity: 1,
      depthWrite: false,
      toneMapped: false,
    });
    const logoFront = new THREE.Mesh(logoPlaneGeo, logoFrontMat);
    logoFront.position.z = panelDepth / 2 + 0.088;
    panelGroup.add(logoFront);

    // Subtle soft ambient backlight halo strictly behind the logo silhouette
    const logoBackGlow = new THREE.Mesh(
      new THREE.PlaneGeometry(2.55, 2.55),
      new THREE.MeshBasicMaterial({
        map: glowSpriteTex,
        color: 0x078bff,
        transparent: true,
        opacity: 0.34,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    logoBackGlow.position.z = panelDepth / 2 + 0.04;
    panelGroup.add(logoBackGlow);

    // Exact original logo mirrored gently on reverse side for 3D depth during rotation
    const logoBackMat = new THREE.MeshBasicMaterial({
      map: exactLogoTex,
      transparent: true,
      opacity: 0.62,
      depthWrite: false,
      toneMapped: false,
    });
    const logoBack = new THREE.Mesh(logoPlaneGeo, logoBackMat);
    logoBack.position.z = -(panelDepth / 2 + 0.088);
    logoBack.rotation.y = Math.PI;
    panelGroup.add(logoBack);

    // Subtle 3D extruded floating depth shadow behind the B texture
    const glassSheenMat = new THREE.MeshBasicMaterial({
      map: glowSpriteTex,
      color: 0x52cbff,
      transparent: true,
      opacity: 0.25,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const glassCoreGlow = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.6), glassSheenMat);
    glassCoreGlow.position.z = 0.02;
    panelGroup.add(glassCoreGlow);

    // Bright Electric-Blue Glowing Perimeter Edges (front + back neon tubes + soft halo)
    const edgePoints2D = roundedShape.getPoints(96);
    const createEdgeTube = (zOffset, radius, color, opacity, additive = false) => {
      const pts3D = edgePoints2D.map((p) => new THREE.Vector3(p.x, p.y, zOffset));
      const curve = new THREE.CatmullRomCurve3(pts3D, true);
      const tubeGeo = new THREE.TubeGeometry(curve, 128, radius, 12, true);
      const tubeMat = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity,
        blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
        depthWrite: !additive,
      });
      return new THREE.Mesh(tubeGeo, tubeMat);
    };

    const frontRimZ = panelDepth / 2 + 0.055;
    panelGroup.add(createEdgeTube(frontRimZ, 0.026, 0x8be2ff, 1.0));
    panelGroup.add(createEdgeTube(frontRimZ, 0.062, 0x078bff, 0.42, true));
    panelGroup.add(createEdgeTube(-frontRimZ, 0.024, 0x00a6ff, 0.85));
    panelGroup.add(createEdgeTube(-frontRimZ, 0.058, 0x078bff, 0.34, true));

    // Inner thin cyan bevel accent
    const innerEdgeShape = createRoundedRectShape(panelSize - 0.14, panelSize - 0.14, panelRadius - 0.06);
    const innerPts3D = innerEdgeShape.getPoints(72).map((p) => new THREE.Vector3(p.x, p.y, frontRimZ + 0.008));
    const innerLineGeo = new THREE.BufferGeometry().setFromPoints(innerPts3D);
    const innerLine = new THREE.LineLoop(
      innerLineGeo,
      new THREE.LineBasicMaterial({ color: 0xb7ecff, transparent: true, opacity: 0.45 })
    );
    panelGroup.add(innerLine);

    // 3. Two Luminous Orbital Rings Rotating Around the Floating Logo
    const orbitalPivotA = new THREE.Group();
    orbitalPivotA.position.set(0, 0.56, 0);
    orbitalPivotA.rotation.set(Math.PI * 0.42, 0.18, -0.22);
    masterGroup.add(orbitalPivotA);

    const ringAMain = new THREE.Mesh(
      new THREE.TorusGeometry(2.65, 0.026, 20, 140),
      new THREE.MeshBasicMaterial({ color: 0x58ceff })
    );
    const ringAGlow = new THREE.Mesh(
      new THREE.TorusGeometry(2.65, 0.075, 16, 140),
      new THREE.MeshBasicMaterial({
        color: 0x078bff,
        transparent: true,
        opacity: 0.32,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    orbitalPivotA.add(ringAMain, ringAGlow);

    // Orbiting luminous nodes on Ring A
    for (let i = 0; i < 3; i++) {
      const angle = (i / 3) * Math.PI * 2;
      const node = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: glowSpriteTex,
          color: i === 0 ? 0xffffff : 0x00a6ff,
          transparent: true,
          opacity: 0.95,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      node.position.set(Math.cos(angle) * 2.65, Math.sin(angle) * 2.65, 0);
      node.scale.set(0.45, 0.45, 1);
      orbitalPivotA.add(node);
    }

    const orbitalPivotB = new THREE.Group();
    orbitalPivotB.position.set(0, 0.52, 0);
    orbitalPivotB.rotation.set(Math.PI * 0.54, -0.28, 0.34);
    masterGroup.add(orbitalPivotB);

    const ringBMain = new THREE.Mesh(
      new THREE.TorusGeometry(3.15, 0.018, 16, 140),
      new THREE.MeshBasicMaterial({ color: 0x00a6ff, transparent: true, opacity: 0.92 })
    );
    const ringBGlow = new THREE.Mesh(
      new THREE.TorusGeometry(3.15, 0.058, 14, 140),
      new THREE.MeshBasicMaterial({
        color: 0x078bff,
        transparent: true,
        opacity: 0.25,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    orbitalPivotB.add(ringBMain, ringBGlow);

    for (let i = 0; i < 2; i++) {
      const angle = i * Math.PI + 0.7;
      const node = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: glowSpriteTex,
          color: 0x7ce0ff,
          transparent: true,
          opacity: 0.9,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      node.position.set(Math.cos(angle) * 3.15, Math.sin(angle) * 3.15, 0);
      node.scale.set(0.36, 0.36, 1);
      orbitalPivotB.add(node);
    }

    // 4. Circular Futuristic Metallic Platform Underneath
    const platformGroup = new THREE.Group();
    platformGroup.position.set(0, -1.92, 0);
    masterGroup.add(platformGroup);

    const darkMetalMat = new THREE.MeshStandardMaterial({
      color: 0x071324,
      metalness: 0.88,
      roughness: 0.26,
      envMapIntensity: 1.5,
    });

    const baseTier = new THREE.Mesh(new THREE.CylinderGeometry(2.72, 2.96, 0.3, 96), darkMetalMat);
    baseTier.position.y = -0.18;
    platformGroup.add(baseTier);

    const midTier = new THREE.Mesh(new THREE.CylinderGeometry(2.22, 2.48, 0.2, 96), darkMetalMat);
    midTier.position.y = 0.05;
    platformGroup.add(midTier);

    // Reflective brushed metallic top disc with blue light reflections
    const topDisc = new THREE.Mesh(
      new THREE.CircleGeometry(2.2, 96),
      new THREE.MeshStandardMaterial({
        map: platformTopTex,
        metalness: 0.82,
        roughness: 0.18,
        emissive: new THREE.Color(0x042f66),
        emissiveIntensity: 0.95,
        envMapIntensity: 1.8,
      })
    );
    topDisc.rotation.x = -Math.PI / 2;
    topDisc.position.y = 0.155;
    platformGroup.add(topDisc);

    // Concentric glowing electric-blue rings on platform
    const platformRings = [
      { r: 2.75, y: -0.04, t: 0.022, c: 0x078bff, o: 0.95 },
      { r: 2.22, y: 0.16, t: 0.022, c: 0x00a6ff, o: 1.0 },
      { r: 1.62, y: 0.165, t: 0.02, c: 0x5dd4ff, o: 0.95 },
      { r: 1.06, y: 0.17, t: 0.016, c: 0x078bff, o: 0.8 },
    ];
    platformRings.forEach((cfg) => {
      const rMesh = new THREE.Mesh(
        new THREE.TorusGeometry(cfg.r, cfg.t, 12, 120),
        new THREE.MeshBasicMaterial({ color: cfg.c, transparent: true, opacity: cfg.o })
      );
      rMesh.rotation.x = Math.PI / 2;
      rMesh.position.y = cfg.y;
      platformGroup.add(rMesh);
    });

    // Reflected blue glow pool on top of the platform and floor beneath
    const topReflection = new THREE.Mesh(
      new THREE.PlaneGeometry(4.4, 4.4),
      new THREE.MeshBasicMaterial({
        map: floorGlowTex,
        transparent: true,
        opacity: 0.78,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    topReflection.rotation.x = -Math.PI / 2;
    topReflection.position.y = 0.178;
    platformGroup.add(topReflection);

    const floorReflection = new THREE.Mesh(
      new THREE.PlaneGeometry(8.8, 8.8),
      new THREE.MeshBasicMaterial({
        map: floorGlowTex,
        transparent: true,
        opacity: 0.65,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    floorReflection.rotation.x = -Math.PI / 2;
    floorReflection.position.y = -0.34;
    platformGroup.add(floorReflection);

    // Subtle holographic vertical beam connecting platform to floating panel
    const beamGeo = new THREE.CylinderGeometry(1.15, 1.55, 2.25, 48, 1, true);
    const beamMat = new THREE.MeshBasicMaterial({
      color: 0x078bff,
      transparent: true,
      opacity: 0.055,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const beam = new THREE.Mesh(beamGeo, beamMat);
    beam.position.y = 1.25;
    platformGroup.add(beam);

    // 5. Multiple Floating Transparent Blue Geometric Cubes
    const cubesConfig = [
      { pos: [-2.45, 1.85, 0.75], size: 0.42, speed: 0.75, phase: 0.2 },
      { pos: [2.35, -0.35, 1.35], size: 0.56, speed: 0.62, phase: 1.4 },
      { pos: [2.55, 2.05, -0.9], size: 0.34, speed: 0.9, phase: 2.5 },
      { pos: [-2.75, -0.65, -0.4], size: 0.36, speed: 0.7, phase: 3.1 },
      { pos: [0.55, 2.55, -0.55], size: 0.26, speed: 1.05, phase: 4.2 },
      { pos: [-1.4, -1.05, 1.65], size: 0.28, speed: 0.85, phase: 5.0 },
      { pos: [1.95, 1.25, 1.55], size: 0.22, speed: 1.15, phase: 0.9 },
    ];

    const floatingCubes = cubesConfig.map((cfg) => {
      const group = new THREE.Group();
      group.position.set(...cfg.pos);

      const cubeGeo = new THREE.BoxGeometry(cfg.size, cfg.size, cfg.size);
      const cubeMat = new THREE.MeshPhysicalMaterial({
        color: 0x078bff,
        metalness: 0.15,
        roughness: 0.08,
        clearcoat: 1,
        transparent: true,
        opacity: 0.34,
        envMapIntensity: 1.8,
      });
      const cubeMesh = new THREE.Mesh(cubeGeo, cubeMat);
      group.add(cubeMesh);

      const edges = new THREE.LineSegments(
        new THREE.EdgesGeometry(cubeGeo),
        new THREE.LineBasicMaterial({ color: 0x62d8ff, transparent: true, opacity: 0.95 })
      );
      group.add(edges);

      const core = new THREE.Mesh(
        new THREE.BoxGeometry(cfg.size * 0.38, cfg.size * 0.38, cfg.size * 0.38),
        new THREE.MeshBasicMaterial({
          color: 0x00a6ff,
          transparent: true,
          opacity: 0.45,
          blending: THREE.AdditiveBlending,
        })
      );
      group.add(core);

      masterGroup.add(group);
      return { group, basePos: new THREE.Vector3(...cfg.pos), speed: cfg.speed, phase: cfg.phase };
    });

    // 6. Glowing Blue Floating Particles
    const particleCount = 140;
    const particlePositions = new Float32Array(particleCount * 3);
    const particleSpeeds = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 0.8 + Math.random() * 4.2;
      particlePositions[i * 3] = Math.cos(angle) * radius;
      particlePositions[i * 3 + 1] = -2.2 + Math.random() * 5.6;
      particlePositions[i * 3 + 2] = Math.sin(angle) * radius * 0.7 - 0.2;
      particleSpeeds[i] = 0.18 + Math.random() * 0.38;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      map: glowSpriteTex,
      color: 0x4cc4ff,
      size: 0.14,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    masterGroup.add(particles);

    // Smooth mouse parallax tracking
    const targetMouse = { x: 0, y: 0 };
    const currentMouse = { x: 0, y: 0 };

    const handlePointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      const ny = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1;
      targetMouse.x = THREE.MathUtils.clamp(nx, -1.2, 1.2);
      targetMouse.y = THREE.MathUtils.clamp(ny, -1.2, 1.2);
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 280);
      const h = Math.max(container.clientHeight, 280);
      updateCameraFit(w, h);
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // Animation loop
    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      frameId = window.requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      // Smooth damped mouse follow
      currentMouse.x += (targetMouse.x - currentMouse.x) * 0.05;
      currentMouse.y += (targetMouse.y - currentMouse.y) * 0.05;

      masterGroup.rotation.y = currentMouse.x * 0.28 + Math.sin(elapsed * 0.28) * 0.06;
      masterGroup.rotation.x = currentMouse.y * 0.14;

      // Floating glass ByteHub panel hover
      panelGroup.position.y = 0.62 + Math.sin(elapsed * 1.15) * 0.14;
      panelGroup.rotation.y = -0.18 + Math.sin(elapsed * 0.65) * 0.12 + currentMouse.x * 0.12;
      panelGroup.rotation.z = 0.065 + Math.cos(elapsed * 0.85) * 0.03;

      // Continuous luminous orbital rings rotation
      orbitalPivotA.rotation.z = -0.22 + elapsed * 0.42;
      orbitalPivotB.rotation.z = 0.34 - elapsed * 0.28;

      // Pulsing reflection & core glow
      const pulse = 0.88 + Math.sin(elapsed * 2.1) * 0.12;
      backHalo.material.opacity = 0.56 * pulse;
      topReflection.material.opacity = 0.72 * pulse;
      coreLight.intensity = 11.5 * pulse;

      // Also scale floating glass sheen + inner core cleanly
      glassCoreGlow.material.opacity = 0.22 * pulse;

      // Floating geometric cubes drift & spin
      floatingCubes.forEach((cube, idx) => {
        cube.group.position.y = cube.basePos.y + Math.sin(elapsed * cube.speed + cube.phase) * 0.22;
        cube.group.rotation.x = elapsed * 0.38 * cube.speed + idx;
        cube.group.rotation.y = elapsed * 0.48 * cube.speed + idx * 0.5;
      });

      // Rising glowing blue particles
      const posAttr = particleGeo.getAttribute('position');
      for (let i = 0; i < particleCount; i++) {
        let py = posAttr.getY(i) + particleSpeeds[i] * 0.012;
        if (py > 3.5) py = -2.2;
        posAttr.setY(i, py);
      }
      posAttr.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      resizeObserver.disconnect();
      envRT.dispose();
      glassBackdropTex.dispose();
      exactLogoTex.dispose();
      glowSpriteTex.dispose();
      floorGlowTex.dispose();
      platformTopTex.dispose();
      glassGeo.dispose();
      glassMat.dispose();
      faceGeo.dispose();
      faceMat.dispose();
      faceBack.material.dispose();
      logoPlaneGeo.dispose();
      logoFrontMat.dispose();
      logoBackMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
    };
  }, []);

  if (webglError) {
    return (
      <div className="hero-3d-fallback" aria-label="The ByteHub 3D Logo Installation">
        <div className="fallback-ring fallback-ring--one" />
        <div className="fallback-ring fallback-ring--two" />
        <div className="fallback-panel">
          <img
            src="/bytehub-logo.png"
            alt="The ByteHub"
            className="fallback-logo-img"
            draggable="false"
          />
        </div>
        <div className="fallback-platform" />
      </div>
    );
  }

  return (
    <div
      className="hero-3d-stage"
      ref={containerRef}
      role="img"
      aria-label="Interactive 3D ByteHub glowing glass logo installation floating above a futuristic metallic platform"
    />
  );
}
