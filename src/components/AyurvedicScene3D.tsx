import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  ZoomIn,
  ZoomOut,
  FlipHorizontal2,
} from 'lucide-react';
import type { Product } from '../types';

interface AyurvedicScene3DProps {
  product: Product;
  variant?: 'hero' | 'studio' | 'modal';
  height?: number;
  defaultOrbit?: boolean;
}

function drawGoldLeafSprig(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number,
  flipX = false
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flipX ? -scale : scale, scale);
  ctx.strokeStyle = '#C9A44C';
  ctx.lineWidth = 2.4;
  ctx.lineCap = 'round';

  // Stem
  ctx.beginPath();
  ctx.moveTo(0, 80);
  ctx.quadraticCurveTo(10, 20, -4, -65);
  ctx.stroke();

  const leaves = [
    { px: 4, py: 42, ang: -0.65, len: 34 },
    { px: 2, py: 12, ang: 0.65, len: 36 },
    { px: 1, py: -18, ang: -0.6, len: 32 },
    { px: -1, py: -44, ang: 0.55, len: 26 },
  ];

  for (const lf of leaves) {
    ctx.save();
    ctx.translate(lf.px, lf.py);
    ctx.rotate(lf.ang);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(lf.len * 0.45, -lf.len * 0.35, lf.len, 0);
    ctx.quadraticCurveTo(lf.len * 0.45, lf.len * 0.35, 0, 0);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(lf.len * 0.78, 0);
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}

function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number
): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (ctx.measureText(next).width <= maxWidth) {
      current = next;
    } else {
      if (current) lines.push(current);
      current = word;
      if (lines.length === maxLines) break;
    }
  }
  if (current && lines.length < maxLines) lines.push(current);
  return lines;
}

function createLabelTexture(
  product: Product,
  overrideName?: string,
  overrideColor?: string
): THREE.CanvasTexture {
  const w = 1024;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  const accent = overrideColor || product.color || '#0A4D2A';
  const titleRaw = (overrideName || product.name)
    .replace(/\s*\(.*\)/, '')
    .replace(/\s+(Drops|Tablets?|Capsules|Softgels|Syrup|Serum|Resin)$/i, '')
    .toUpperCase();
  const formLabel =
    {
      drops: '— DROPS —',
      tablet: '— TABLETS —',
      capsule: '— CAPSULES —',
      softgel: '— SOFTGELS —',
      syrup: '— SYRUP —',
      serum: '— HERBAL SERUM —',
      resin: '— SHUDH RESIN —',
    }[product.form] || '— AYURVEDIC —';

  // Background paper
  ctx.fillStyle = '#FCFBF7';
  ctx.fillRect(0, 0, w, h);

  // Subtle vertical linen sheen
  const bgGrad = ctx.createLinearGradient(0, 0, w, 0);
  bgGrad.addColorStop(0, 'rgba(10, 77, 42, 0.03)');
  bgGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0)');
  bgGrad.addColorStop(1, 'rgba(10, 77, 42, 0.03)');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, w, h);

  // Front half = [0..512], Back half = [512..1024]
  const frontCx = 256;
  const backCx = 768;

  // Curved signature sash on front (spanning softly into edges)
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, 520, h);
  ctx.clip();

  ctx.beginPath();
  ctx.moveTo(0, 175);
  ctx.bezierCurveTo(160, 235, 340, 140, 520, 200);
  ctx.lineTo(520, 355);
  ctx.bezierCurveTo(340, 295, 160, 390, 0, 330);
  ctx.closePath();
  const sashGrad = ctx.createLinearGradient(0, 160, 520, 360);
  sashGrad.addColorStop(0, accent);
  sashGrad.addColorStop(0.55, accent);
  sashGrad.addColorStop(1, '#081b11');
  ctx.fillStyle = sashGrad;
  ctx.fill();

  // Metallic gold upper & lower wave trim
  const goldGrad = ctx.createLinearGradient(0, 150, 520, 360);
  goldGrad.addColorStop(0, '#B88928');
  goldGrad.addColorStop(0.5, '#F4DC88');
  goldGrad.addColorStop(1, '#B88928');
  ctx.strokeStyle = goldGrad;
  ctx.lineWidth = 6;

  ctx.beginPath();
  ctx.moveTo(0, 175);
  ctx.bezierCurveTo(160, 235, 340, 140, 520, 200);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(0, 330);
  ctx.bezierCurveTo(160, 390, 340, 295, 520, 355);
  ctx.stroke();

  // Botanical gold leaf flourishes on white areas
  drawGoldLeafSprig(ctx, 42, 405, 0.72, false);
  drawGoldLeafSprig(ctx, 470, 115, 0.75, true);
  drawGoldLeafSprig(ctx, 466, 415, 0.65, true);
  ctx.restore();

  // Brand emblem + wordmark at top front
  ctx.save();
  ctx.translate(frontCx, 62);
  // Stylized green leaf + gold diamond spark
  ctx.fillStyle = '#0A4D2A';
  ctx.beginPath();
  ctx.moveTo(-16, 12);
  ctx.quadraticCurveTo(-24, -14, 0, -24);
  ctx.quadraticCurveTo(8, -2, -16, 12);
  ctx.fill();

  ctx.fillStyle = '#C9A44C';
  ctx.beginPath();
  ctx.moveTo(6, -16);
  ctx.quadraticCurveTo(10, -4, 22, 0);
  ctx.quadraticCurveTo(10, 4, 6, 16);
  ctx.quadraticCurveTo(2, 4, -10, 0);
  ctx.quadraticCurveTo(2, -4, 6, -16);
  ctx.fill();
  ctx.restore();

  ctx.textAlign = 'center';
  ctx.fillStyle = '#0A4D2A';
  ctx.font = '800 32px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('OVNTA', frontCx, 108);

  ctx.fillStyle = '#526056';
  ctx.font = '600 13px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('W E L L N E S S S', frontCx, 127);

  ctx.fillStyle = '#8C6B1F';
  ctx.font = 'italic 600 13px "Fraunces", Georgia, serif';
  ctx.fillText('Nature se Future tak', frontCx, 146);

  // Product name inside sash
  ctx.fillStyle = '#FFFFFF';
  const nameFontSize =
    titleRaw.length > 13 ? 28 : titleRaw.length > 9 ? 34 : 42;
  ctx.font = `700 ${nameFontSize}px "Fraunces", Georgia, serif`;
  ctx.fillText(titleRaw, frontCx, 266, 430);

  ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
  ctx.font = '700 15px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(formLabel, frontCx, 300);

  // Bottom front details
  ctx.fillStyle = '#142219';
  ctx.font = '700 14px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(
    (product.labelLine || 'AN AYURVEDIC PROPRIETARY PRODUCT').toUpperCase(),
    frontCx,
    404,
    380
  );

  ctx.fillStyle = '#0A4D2A';
  ctx.font = '800 22px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(product.size.toUpperCase(), frontCx, 436);

  // ---- BACK SIDE OF BOTTLE (512..1024) ----
  ctx.strokeStyle = 'rgba(201, 164, 76, 0.45)';
  ctx.lineWidth = 2;
  ctx.strokeRect(542, 34, 452, 444);

  // Top gold bar on back
  ctx.fillStyle = '#0A4D2A';
  ctx.fillRect(542, 34, 452, 54);
  ctx.fillStyle = '#F8E39A';
  ctx.font = '700 16px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('AYURVEDIC FORMULATION · OVNTA WELLNESSS', backCx, 67);

  ctx.textAlign = 'left';
  ctx.fillStyle = '#0A4D2A';
  ctx.font = '800 14px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('KEY BOTANICALS', 572, 122);

  ctx.fillStyle = '#25352A';
  ctx.font = '500 14.5px "Plus Jakarta Sans", sans-serif';
  const ingLines = wrapLines(ctx, product.enIng, 392, 4);
  ingLines.forEach((ln, idx) => {
    ctx.fillText(ln, 572, 148 + idx * 21);
  });

  ctx.fillStyle = '#0A4D2A';
  ctx.font = '800 14px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('SUGGESTED USE', 572, 256);

  ctx.fillStyle = '#25352A';
  ctx.font = '500 14px "Plus Jakarta Sans", sans-serif';
  const howLines = wrapLines(ctx, product.enHow, 392, 3);
  howLines.forEach((ln, idx) => {
    ctx.fillText(ln, 572, 282 + idx * 20);
  });

  ctx.fillStyle = '#0A4D2A';
  ctx.font = '800 14px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('QUALITY & ORIGIN', 572, 368);

  ctx.fillStyle = '#4B5B50';
  ctx.font = '500 13px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Crafted in Ludhiana, Punjab, India.', 572, 392);
  ctx.fillText('Store in a cool, dry place away from sunlight.', 572, 412);

  // Batch seal badge
  ctx.fillStyle = '#F2EFE6';
  ctx.fillRect(572, 430, 392, 30);
  ctx.fillStyle = '#0A4D2A';
  ctx.font = '700 12px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('BATCH VERIFIED · GMP INSPIRED · +91 91151-11553', backCx, 449);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}

function createRadialGlowTexture(
  innerColor: string,
  outerColor: string
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(64, 64, 4, 64, 64, 62);
  grad.addColorStop(0, innerColor);
  grad.addColorStop(1, outerColor);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildSinglePack(
  product: Product,
  disposables: Array<{ dispose: () => void }>,
  overrideName?: string,
  overrideColor?: string
): THREE.Group {
  const group = new THREE.Group();
  const isJar =
    product.form === 'tablet' ||
    product.form === 'capsule' ||
    product.form === 'softgel' ||
    product.form === 'resin';
  const isSerum = product.form === 'serum';

  const labelTex = createLabelTexture(product, overrideName, overrideColor);
  disposables.push(labelTex);

  const whiteBottleMat = new THREE.MeshPhysicalMaterial({
    color: isSerum ? 0x0e3b25 : 0xf7f6f1,
    roughness: isSerum ? 0.16 : 0.28,
    metalness: 0.04,
    clearcoat: 0.65,
    clearcoatRoughness: 0.2,
  });
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xd4af37,
    roughness: 0.24,
    metalness: 0.85,
  });
  const capMat = new THREE.MeshPhysicalMaterial({
    color: isJar ? 0xc9a44c : isSerum ? 0x161c18 : 0xf4f3ef,
    roughness: isJar ? 0.25 : 0.22,
    metalness: isJar ? 0.82 : 0.04,
    clearcoat: isJar ? 0.4 : 0.5,
  });
  const labelMat = new THREE.MeshStandardMaterial({
    map: labelTex,
    roughness: 0.36,
    metalness: 0.05,
  });

  disposables.push(whiteBottleMat, goldMat, capMat, labelMat);

  if (isJar) {
    // Apothecary wide-mouth jar
    const jarPoints = [
      new THREE.Vector2(0, -1.05),
      new THREE.Vector2(0.84, -1.05),
      new THREE.Vector2(0.92, -0.96),
      new THREE.Vector2(0.92, 0.52),
      new THREE.Vector2(0.82, 0.66),
      new THREE.Vector2(0.76, 0.72),
      new THREE.Vector2(0.76, 0.86),
      new THREE.Vector2(0, 0.86),
    ];
    const bodyGeo = new THREE.LatheGeometry(jarPoints, 56);
    const bodyMesh = new THREE.Mesh(bodyGeo, whiteBottleMat);
    bodyMesh.castShadow = true;
    bodyMesh.receiveShadow = true;
    group.add(bodyMesh);

    // Wrap label cylinder
    const labelGeo = new THREE.CylinderGeometry(0.928, 0.928, 1.24, 56, 1, true);
    labelGeo.rotateY(-Math.PI * 0.5);
    const labelMesh = new THREE.Mesh(labelGeo, labelMat);
    labelMesh.position.y = -0.22;
    group.add(labelMesh);

    // Gold collar ring
    const ringGeo = new THREE.TorusGeometry(0.8, 0.032, 16, 48);
    ringGeo.rotateX(Math.PI / 2);
    const ringMesh = new THREE.Mesh(ringGeo, goldMat);
    ringMesh.position.y = 0.68;
    group.add(ringMesh);

    // Brushed gold ribbed cap
    const capGeo = new THREE.CylinderGeometry(0.83, 0.83, 0.38, 48);
    const capMesh = new THREE.Mesh(capGeo, capMat);
    capMesh.position.y = 0.94;
    capMesh.castShadow = true;
    group.add(capMesh);

    disposables.push(bodyGeo, labelGeo, ringGeo, capGeo);
  } else {
    // Sleek OVNTA cylindrical bottle (matching real OVNTA Drops & Serum geometry)
    const bodyPoints = [
      new THREE.Vector2(0, -1.28),
      new THREE.Vector2(0.64, -1.28),
      new THREE.Vector2(0.72, -1.18),
      new THREE.Vector2(0.72, 0.36),
      new THREE.Vector2(0.66, 0.56),
      new THREE.Vector2(0.42, 0.72),
      new THREE.Vector2(0.4, 0.92),
      new THREE.Vector2(0, 0.92),
    ];
    const bodyGeo = new THREE.LatheGeometry(bodyPoints, 56);
    const bodyMesh = new THREE.Mesh(bodyGeo, whiteBottleMat);
    bodyMesh.castShadow = true;
    bodyMesh.receiveShadow = true;
    group.add(bodyMesh);

    // Label wrap
    const labelGeo = new THREE.CylinderGeometry(0.726, 0.726, 1.38, 56, 1, true);
    labelGeo.rotateY(-Math.PI * 0.5);
    const labelMesh = new THREE.Mesh(labelGeo, labelMat);
    labelMesh.position.y = -0.42;
    group.add(labelMesh);

    if (isSerum) {
      // Gold dropper collar + black rubber dropper pipette bulb
      const collarGeo = new THREE.CylinderGeometry(0.45, 0.45, 0.28, 40);
      const collarMesh = new THREE.Mesh(collarGeo, goldMat);
      collarMesh.position.y = 0.96;
      group.add(collarMesh);

      const bulbGeo = new THREE.CapsuleGeometry(0.24, 0.42, 12, 28);
      const bulbMesh = new THREE.Mesh(bulbGeo, capMat);
      bulbMesh.position.y = 1.34;
      bulbMesh.castShadow = true;
      group.add(bulbMesh);
      disposables.push(collarGeo, bulbGeo);
    } else {
      // Authentic OVNTA Flip-Top Cap with gold neck accent + front thumb notch
      const collarRingGeo = new THREE.TorusGeometry(0.44, 0.02, 12, 40);
      collarRingGeo.rotateX(Math.PI / 2);
      const collarRing = new THREE.Mesh(collarRingGeo, goldMat);
      collarRing.position.y = 0.74;
      group.add(collarRing);

      const capGeo = new THREE.CylinderGeometry(0.49, 0.5, 0.66, 48);
      const capMesh = new THREE.Mesh(capGeo, capMat);
      capMesh.position.y = 1.12;
      capMesh.castShadow = true;
      group.add(capMesh);

      const capTopGeo = new THREE.SphereGeometry(
        0.49,
        40,
        16,
        0,
        Math.PI * 2,
        0,
        Math.PI * 0.35
      );
      const capTop = new THREE.Mesh(capTopGeo, capMat);
      capTop.scale.set(1, 0.25, 1);
      capTop.position.y = 1.43;
      group.add(capTop);

      // Subtle thumb notch on front of flip cap
      const notchGeo = new THREE.CylinderGeometry(0.14, 0.14, 0.04, 24);
      notchGeo.rotateX(Math.PI / 2);
      const notchMat = new THREE.MeshStandardMaterial({
        color: 0xe3e1d9,
        roughness: 0.45,
      });
      const notch = new THREE.Mesh(notchGeo, notchMat);
      notch.position.set(0, 1.24, 0.49);
      group.add(notch);

      disposables.push(collarRingGeo, capGeo, capTopGeo, notchGeo, notchMat);
    }

    disposables.push(bodyGeo, labelGeo);
  }

  return group;
}

export const AyurvedicScene3D: React.FC<AyurvedicScene3DProps> = ({
  product,
  variant = 'hero',
  height,
  defaultOrbit = true,
}) => {
  const hostRef = useRef<HTMLDivElement>(null);
  const [autoRotate, setAutoRotate] = useState(true);
  const [showOrbit, setShowOrbit] = useState(defaultOrbit);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [viewSide, setViewSide] = useState<'front' | 'back'>('front');

  const controlsRef = useRef({
    autoRotate: true,
    targetRotY: 0.28,
    currentRotY: 0.28,
    targetRotX: 0.08,
    currentRotX: 0.08,
    targetZoom: 1,
    currentZoom: 1,
    isDragging: false,
    lastX: 0,
    lastY: 0,
    reducedMotion: false,
  });

  useEffect(() => {
    controlsRef.current.autoRotate = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    controlsRef.current.targetZoom = zoomLevel;
  }, [zoomLevel]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    controlsRef.current.reducedMotion = motionQuery.matches;
    if (motionQuery.matches) {
      setAutoRotate(false);
      controlsRef.current.autoRotate = false;
    }

    const disposables: Array<{ dispose: () => void }> = [];
    const width = host.clientWidth || 460;
    const targetH = height || host.clientHeight || 440;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(34, width / targetH, 0.1, 50);
    camera.position.set(0, 0.42, 6.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, targetH);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    host.appendChild(renderer.domElement);

    // Warm studio 3-point + botanical rim lighting
    const hemiLight = new THREE.HemisphereLight(0xfffdf5, 0x1e4a2b, 1.35);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff7e6, 2.1);
    keyLight.position.set(4.5, 6.5, 5.5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 20;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xd9f2e1, 0.95);
    fillLight.position.set(-5, 2.5, 3);
    scene.add(fillLight);

    const rimLight = new THREE.PointLight(0xe5c158, 3.4, 12);
    rimLight.position.set(-2.5, 2.8, -3.5);
    scene.add(rimLight);

    // Product Pivot Group
    const stageGroup = new THREE.Group();
    scene.add(stageGroup);

    const productGroup = new THREE.Group();
    if (product.combo && product.combo > 1) {
      const count = product.combo;
      const cols = product.comboColors || ['#5b0a73', '#1fa3dc', '#8e0f2b', '#1b5e20'];
      const names = product.comboNames || ['Aabha', 'Alkaline', 'Heart Preuro', 'Fat Free'];
      const spread = count === 2 ? 0.85 : 0.72;
      for (let i = 0; i < count; i++) {
        const bottle = buildSinglePack(
          product,
          disposables,
          names[i] || product.name,
          cols[i] || product.color
        );
        const offset = (i - (count - 1) / 2) * spread;
        bottle.position.set(offset, 0, -Math.abs(offset) * 0.35);
        bottle.scale.setScalar(count === 2 ? 0.78 : 0.62);
        productGroup.add(bottle);
      }
    } else {
      productGroup.add(buildSinglePack(product, disposables));
    }
    stageGroup.add(productGroup);

    // Studio Plinth + Contact Shadow
    const plinthGroup = new THREE.Group();
    plinthGroup.position.y = -1.42;
    const plinthGeo = new THREE.CylinderGeometry(1.52, 1.62, 0.14, 64);
    const plinthMat = new THREE.MeshStandardMaterial({
      color: 0xf4efe4,
      roughness: 0.48,
      metalness: 0.08,
    });
    const plinthMesh = new THREE.Mesh(plinthGeo, plinthMat);
    plinthMesh.receiveShadow = true;
    plinthGroup.add(plinthMesh);

    const plinthGoldGeo = new THREE.TorusGeometry(1.53, 0.018, 12, 64);
    plinthGoldGeo.rotateX(Math.PI / 2);
    const plinthGoldMat = new THREE.MeshStandardMaterial({
      color: 0xc9a44c,
      roughness: 0.28,
      metalness: 0.85,
    });
    const plinthGold = new THREE.Mesh(plinthGoldGeo, plinthGoldMat);
    plinthGold.position.y = 0.065;
    plinthGroup.add(plinthGold);

    const shadowTex = createRadialGlowTexture(
      'rgba(10, 35, 18, 0.28)',
      'rgba(10, 35, 18, 0)'
    );
    const shadowGeo = new THREE.PlaneGeometry(2.5, 2.5);
    shadowGeo.rotateX(-Math.PI / 2);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
    });
    const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
    shadowMesh.position.y = 0.075;
    plinthGroup.add(shadowMesh);

    stageGroup.add(plinthGroup);
    disposables.push(
      plinthGeo,
      plinthMat,
      plinthGoldGeo,
      plinthGoldMat,
      shadowTex,
      shadowGeo,
      shadowMat
    );

    // Botanical Orbit Group (Golden Rings + Essence Orbs)
    const orbitGroup = new THREE.Group();
    orbitGroup.visible = showOrbit;
    const ringGeo1 = new THREE.TorusGeometry(1.48, 0.009, 12, 96);
    const ringGeo2 = new THREE.TorusGeometry(1.76, 0.007, 12, 96);
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      roughness: 0.25,
      metalness: 0.85,
      transparent: true,
      opacity: 0.55,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat);
    ring1.rotation.set(Math.PI * 0.44, 0.25, 0);
    const ring2 = new THREE.Mesh(ringGeo2, ringMat);
    ring2.rotation.set(Math.PI * 0.56, -0.35, 0);
    orbitGroup.add(ring1, ring2);

    const orbGeo = new THREE.SphereGeometry(0.085, 24, 24);
    const orbGreenMat = new THREE.MeshPhysicalMaterial({
      color: 0x1c7c3e,
      roughness: 0.15,
      metalness: 0.1,
      clearcoat: 1,
    });
    const orbGoldMat = new THREE.MeshStandardMaterial({
      color: 0xe6c465,
      roughness: 0.2,
      metalness: 0.85,
    });
    const orbNodes: Array<{ mesh: THREE.Mesh; radius: number; speed: number; phase: number; yAmp: number }> = [];
    for (let i = 0; i < 6; i++) {
      const m = new THREE.Mesh(orbGeo, i % 2 === 0 ? orbGoldMat : orbGreenMat);
      orbitGroup.add(m);
      orbNodes.push({
        mesh: m,
        radius: i % 2 === 0 ? 1.48 : 1.76,
        speed: i % 2 === 0 ? 0.55 : -0.4,
        phase: (i * Math.PI) / 3,
        yAmp: 0.35 + (i % 3) * 0.12,
      });
    }
    stageGroup.add(orbitGroup);
    disposables.push(ringGeo1, ringGeo2, ringMat, orbGeo, orbGreenMat, orbGoldMat);

    // Floating Golden Botanical Dust
    const particleCount = 48;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const rad = 1.2 + Math.random() * 1.9;
      positions[i * 3] = Math.cos(angle) * rad;
      positions[i * 3 + 1] = -1.2 + Math.random() * 3.0;
      positions[i * 3 + 2] = Math.sin(angle) * rad;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleTex = createRadialGlowTexture(
      'rgba(246, 219, 134, 0.95)',
      'rgba(246, 219, 134, 0)'
    );
    const particleMat = new THREE.PointsMaterial({
      size: 0.14,
      map: particleTex,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      opacity: 0.72,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);
    disposables.push(particleGeo, particleTex, particleMat);

    // Visibility & IntersectionObserver pause to conserve GPU/battery
    let isVisible = true;
    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      if (!isVisible || document.hidden) {
        rafId = 0;
        return;
      }
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();
      const c = controlsRef.current;

      if (c.autoRotate && !c.isDragging && !c.reducedMotion) {
        c.targetRotY += dt * 0.42;
      }

      c.currentRotY += (c.targetRotY - c.currentRotY) * 0.1;
      c.currentRotX += (c.targetRotX - c.currentRotX) * 0.1;
      c.currentZoom += (c.targetZoom - c.currentZoom) * 0.1;

      stageGroup.rotation.y = c.currentRotY;
      stageGroup.rotation.x = c.currentRotX;
      camera.position.z = 6.2 / c.currentZoom;

      if (!c.reducedMotion) {
        productGroup.position.y = Math.sin(elapsed * 1.45) * 0.055;
        particles.rotation.y = elapsed * 0.06;
        orbNodes.forEach((o) => {
          const a = elapsed * o.speed + o.phase;
          o.mesh.position.set(
            Math.cos(a) * o.radius,
            Math.sin(a * 1.3) * o.yAmp,
            Math.sin(a) * o.radius
          );
        });
      }

      orbitGroup.visible = showOrbit;
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    const startLoop = () => {
      if (!rafId && isVisible && !document.hidden) {
        clock.getDelta();
        rafId = requestAnimationFrame(animate);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) startLoop();
      },
      { threshold: 0.05 }
    );
    observer.observe(host);

    const onVisibilityChange = () => {
      if (!document.hidden) startLoop();
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    const handleResize = () => {
      if (!host) return;
      const w = host.clientWidth || 460;
      const h = height || host.clientHeight || 440;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(host);

    startLoop();

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [product.id, height, showOrbit]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    controlsRef.current.isDragging = true;
    controlsRef.current.lastX = e.clientX;
    controlsRef.current.lastY = e.clientY;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!controlsRef.current.isDragging) return;
    const dx = e.clientX - controlsRef.current.lastX;
    const dy = e.clientY - controlsRef.current.lastY;
    controlsRef.current.lastX = e.clientX;
    controlsRef.current.lastY = e.clientY;
    controlsRef.current.targetRotY += dx * 0.011;
    controlsRef.current.targetRotX = Math.max(
      -0.38,
      Math.min(0.45, controlsRef.current.targetRotX + dy * 0.007)
    );
  };

  const handlePointerUp = () => {
    controlsRef.current.isDragging = false;
  };

  const flipToOtherSide = () => {
    const nextSide = viewSide === 'front' ? 'back' : 'front';
    setViewSide(nextSide);
    setAutoRotate(false);
    controlsRef.current.targetRotY = nextSide === 'back' ? Math.PI : 0.15;
    controlsRef.current.targetRotX = 0.06;
  };

  const resetView = () => {
    setViewSide('front');
    setZoomLevel(1);
    controlsRef.current.targetRotY = 0.28;
    controlsRef.current.targetRotX = 0.08;
    setAutoRotate(true);
  };

  return (
    <div
      className={`scene3d scene3d--${variant}`}
      style={{ height: height ? `${height}px` : undefined }}
    >
      <div
        ref={hostRef}
        className="scene3d-canvas"
        role="img"
        aria-label={`Interactive 3D model of ${product.name} (${product.size}). Drag to rotate 360 degrees.`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      />

      <div className="scene3d-hint" aria-hidden="true">
        Drag to spin 360° · Inspect front &amp; ingredients
      </div>

      <div className="scene3d-controls" role="toolbar" aria-label="3D viewer controls">
        <button
          type="button"
          className="scene3d-btn"
          onClick={() => setAutoRotate((v) => !v)}
          aria-label={autoRotate ? 'Pause 360 degree rotation' : 'Play 360 degree rotation'}
          title={autoRotate ? 'Pause rotation' : 'Auto-rotate'}
        >
          {autoRotate ? <Pause size={15} /> : <Play size={15} />}
          <span>{autoRotate ? 'Pause' : 'Spin'}</span>
        </button>

        <button
          type="button"
          className="scene3d-btn"
          onClick={flipToOtherSide}
          aria-label={viewSide === 'front' ? 'View back label ingredients' : 'View front label'}
          title="Flip bottle front/back"
        >
          <FlipHorizontal2 size={15} />
          <span>{viewSide === 'front' ? 'Back Label' : 'Front'}</span>
        </button>

        <button
          type="button"
          className={`scene3d-btn ${showOrbit ? 'is-active' : ''}`}
          onClick={() => setShowOrbit((v) => !v)}
          aria-pressed={showOrbit}
          title="Toggle botanical aura rings"
        >
          <Sparkles size={15} />
          <span>Herbs Aura</span>
        </button>

        <div className="scene3d-zoom-group">
          <button
            type="button"
            className="scene3d-icon-btn"
            onClick={() => setZoomLevel((z) => Math.max(0.78, Number((z - 0.14).toFixed(2))))}
            aria-label="Zoom out 3D model"
            title="Zoom out"
          >
            <ZoomOut size={15} />
          </button>
          <button
            type="button"
            className="scene3d-icon-btn"
            onClick={() => setZoomLevel((z) => Math.min(1.42, Number((z + 0.14).toFixed(2))))}
            aria-label="Zoom in 3D model"
            title="Zoom in"
          >
            <ZoomIn size={15} />
          </button>
          <button
            type="button"
            className="scene3d-icon-btn"
            onClick={resetView}
            aria-label="Reset 3D camera"
            title="Reset view"
          >
            <RotateCcw size={15} />
          </button>
        </div>
      </div>
    </div>
  );
};
