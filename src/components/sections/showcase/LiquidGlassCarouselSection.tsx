"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import * as THREE from "three";
import { ArrowLeft, ArrowRight, ShieldCheck } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import MakroTitle from "@/components/kit/MakroTitle";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export interface LiquidGlassItem {
  image: string;
  title: string;
  subtitle?: string;
  alt?: string;
  href?: string;
}

export interface LiquidGlassCarouselSectionProps {
  tag?: string;
  title: string;
  highlight?: string;
  description?: string;
  items?: LiquidGlassItem[];
  wheel?: "horizontal" | "all" | "off";
  lensColor?: string;
  ariaLabel?: string;
  className?: string;
}

const defaultItems: LiquidGlassItem[] = [
  {
    image: "https://img.b2bpic.net/free-photo/male-electrician-uniform-working-switchboard-electricity_169016-67805.jpg",
    title: "Enterprise Networking",
    subtitle: "UniFi & MikroTik Wi-Fi Architecture",
    alt: "Network engineer setting up switchboard and enterprise networking equipment"
  },
  {
    image: "https://img.b2bpic.net/free-photo/server-infrastructure-systems-delivering-ai-automation-cloud-storage_482257-124360.jpg",
    title: "Data Center & Virtualization",
    subtitle: "VMware Cluster Deployment",
    alt: "High performance server infrastructure and cloud data center"
  },
  {
    image: "https://img.b2bpic.net/free-photo/electrician-overalls-focused-work-switchboard-with-fuses-using-tablet_169016-66862.jpg",
    title: "Firewall Defense",
    subtitle: "Network Isolation & Encrypted VPNs",
    alt: "Engineer configuring network firewall and security parameters"
  },
  {
    image: "https://img.b2bpic.net/free-photo/smart-home-tablet-wall_23-2149036895.jpg",
    title: "CCTV & Access Control",
    subtitle: "Dahua & Hikvision Security Monitoring",
    alt: "CCTV and security access control panel"
  },
  {
    image: "https://img.b2bpic.net/free-photo/man-working-ethernet-switch_23-2148323497.jpg",
    title: "High-Speed Cabling",
    subtitle: "Structured Cat6A & Fiber Patching",
    alt: "Technician connecting ethernet cabling into enterprise network switch"
  },
  {
    image: "https://img.b2bpic.net/free-photo/close-up-shot-device-data-center_482257-110744.jpg",
    title: "Active Directory & Backup",
    subtitle: "Group Policy & Veeam Disaster Recovery",
    alt: "Server hardware racks running backup and active directory services"
  },
  {
    image: "https://img.b2bpic.net/free-photo/male-electrician-works-switchboard-overalls-against-backdrop-emergency-lighting_169016-66784.jpg",
    title: "Business Telephony",
    subtitle: "Grandstream VoIP & IP Gateways",
    alt: "IT engineer maintaining communications and telephony infrastructure"
  }
];

const vertexShader = `
  varying vec2 vUv;
  void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`;

const fragmentShader = `
  #define PI 3.14159265
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uTex;
  uniform vec2  uCenter;
  uniform float uSizeX;
  uniform float uSizeY;
  uniform float uAspect;
  uniform float uZoom;
  uniform float uDispersion;
  uniform float uGlow;
  uniform float uWhiteGlow;
  uniform float uNovaSize;
  uniform float uBlueRing;
  uniform float uRingRadius;
  uniform float uRingWidth;
  uniform float uShimmer;
  uniform float uShimmerFreq;
  uniform float uShimmerSpeed;
  uniform float uShimmerDepth;
  uniform float uTime;
  uniform float uRimStart;
  uniform float uRimTangential;
  uniform float uRimFreq1;
  uniform float uRimFreq2;
  uniform vec3  uBlueColor;
  uniform float uRimLine;
  uniform float uRimLinePos;
  uniform float uRimLineWidth;
  uniform float uVignette;
  uniform float uVignetteSize;
  uniform float uRotation;
  uniform int   uSamples;
  uniform float uInner;
  const int MAX_SAMPLES = 16;
  vec3 scene(vec2 at) { return texture2D(uTex, vec2((at.x - 0.5) * uInner + 0.5, at.y)).rgb; }
  vec3 discLens(vec2 center, float aspectCorrect, out float outA) {
    vec2 p = (vUv - center);
    p.x *= aspectCorrect;
    float ca = cos(uRotation), sa = sin(uRotation);
    p = mat2(ca, -sa, sa, ca) * p;
    vec2 halfSize = vec2(uSizeX, uSizeY);
    float dist = length(p / halfSize);
    outA = 0.0;
    float maskND = dist;
    if (maskND > 1.0) return vec3(0.0);
    float shapeND = clamp(maskND, 0.0, 1.0);
    float nd = clamp(dist, 0.0, 1.0);
    vec2  offset = vUv - center;
    vec2  radialDir = normalize(offset + 1e-6);
    vec2  tangentDir = vec2(-radialDir.y, radialDir.x);
    float angle = atan(p.y, p.x);
    float pull = uZoom * 0.30 * (nd * nd);
    float rimStrength = smoothstep(uRimStart, 1.0, nd);
    float fluidWave = sin(angle * uRimFreq1) * 0.55 + sin(angle * uRimFreq2) * 0.25;
    float rScreen = (uSizeX + uSizeY) * 0.5;
    vec2  rimOff = tangentDir * fluidWave * rimStrength * rScreen * uRimTangential;
    vec2 baseUV = center + offset * (1.0 - pull) + rimOff;
    float rimMask = smoothstep(0.55, 1.0, nd);
    vec2  dispDir = offset * uDispersion * 0.004 * rimMask;
    int N = uSamples;
    if (N < 2) N = 2;
    if (N > MAX_SAMPLES) N = MAX_SAMPLES;
    vec3 col = vec3(0.0);
    vec3 caW = vec3(0.0);
    for (int i = 0; i < MAX_SAMPLES; i++) {
      if (i >= N) break;
      float t = float(i) / float(N - 1);
      vec2 sUV = baseUV + dispDir * (t - 0.5);
      vec3 s = scene(sUV);
      vec3 w = vec3(
        exp(-pow((t - 0.00) / 0.38, 2.0)),
        exp(-pow((t - 0.50) / 0.38, 2.0)),
        exp(-pow((t - 1.00) / 0.38, 2.0))
      );
      col += s * w;
      caW += w;
    }
    col /= max(caW, vec3(0.001));
    col *= mix(0.91, 1.0, smoothstep(0.0, 0.38, shapeND));
    float r2 = shapeND * shapeND * 0.25;
    float gs = max(uNovaSize * uGlow * 0.003, 0.004);
    float nova = exp(-r2 / gs) + exp(-r2 / (gs * 7.0)) * 0.18;
    nova *= uWhiteGlow * (uGlow / 17.0) * 1.15;
    col += vec3(nova);
    float dC = shapeND * 0.5;
    float tR = clamp(uRingRadius, 0.1, 0.49);
    float rW = max(uRingWidth, 0.003);
    float ring = exp(-pow((dC - tR) / rW, 2.0));
    ring *= uBlueRing * (uGlow / 17.0) * 1.8;
    if (uShimmer > 0.5) ring *= sin(angle * uShimmerFreq + uTime * uShimmerSpeed) * uShimmerDepth + (1.0 - uShimmerDepth);
    float ringAura = exp(-pow((dC - tR) / (rW * 6.0), 2.0)) * 0.28 * uBlueRing * (uGlow / 17.0);
    col += uBlueColor * (ring + ringAura);
    col += vec3(exp(-pow((dC - uRimLinePos) / max(uRimLineWidth, 0.0001), 2.0)) * uRimLine);
    outA = smoothstep(1.0, 0.93, maskND);
    return col;
  }
  void main(){
    vec3 base = scene(vUv);
    vec3 outc = base;
    float a = 0.0;
    vec3 c = discLens(uCenter, uAspect, a);
    outc = mix(outc, c, a);
    if (uVignette > 0.001) {
      vec2 vc = vUv - 0.5;
      vc.x *= uAspect;
      float d = length(vc) / max(uVignetteSize, 0.0001);
      float vig = 1.0 - uVignette * smoothstep(0.5, 1.0, d);
      outc *= clamp(vig, 0.0, 1.0);
    }
    gl_FragColor = vec4(outc, 1.0);
  }
`;

const resolveCssColorStr = (css: string, fallback: string, element?: HTMLElement | null): string => {
  if (typeof document === "undefined") return fallback;
  if (css.startsWith("var(")) {
    const varName = css.slice(4, -1).trim();
    const val = getComputedStyle(element || document.documentElement).getPropertyValue(varName).trim();
    if (val) return val;
  }
  return css || fallback;
};

const toColor = (css: string, fallback: string, element?: HTMLElement | null) => {
  if (typeof document === "undefined") return new THREE.Color(fallback);
  const actualCss = resolveCssColorStr(css, fallback, element);
  const c = document.createElement("canvas");
  c.width = 1;
  c.height = 1;
  const ctx = c.getContext("2d");
  if (!ctx) return new THREE.Color(fallback);
  ctx.fillStyle = fallback;
  ctx.fillStyle = actualCss;
  ctx.fillRect(0, 0, 1, 1);
  const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
  return new THREE.Color().setRGB(r / 255, g / 255, b / 255, THREE.SRGBColorSpace);
};

const backgroundOf = (element: HTMLElement) => {
  let node: HTMLElement | null = element;
  while (node && node !== document.documentElement) {
    const color = getComputedStyle(node).backgroundColor;
    if (color && color !== "transparent" && color !== "rgba(0, 0, 0, 0)") return color;
    node = node.parentElement;
  }
  return "#ffffff";
};

export default function LiquidGlassCarouselSection({
  tag = "Deployment Portfolio",
  title = "Infrastructure & security in motion",
  highlight = "security in motion",
  description = "Slide through live key deployments across enterprise Wi-Fi networks, VMware clusters, firewall security, and IP telephony.",
  items = defaultItems,
  wheel = "horizontal",
  lensColor,
  ariaLabel,
  className,
}: LiquidGlassCarouselSectionProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLElement | null)[]>([]);
  const goRef = useRef<(step: number) => void>(() => {});
  const [canvasOn, setCanvasOn] = useState(false);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const mount = canvasRef.current;
    if (!wrapper || !mount || !items.length) return;

    const sideRoom = 0.25;
    const panelHeight = 0.42;
    const panelGap = 36;
    const lensWidth = 1;
    const lensHeight = 0.65;
    const lensRotation = 90;
    const lensWidthNarrow = 1;
    const lensHeightNarrow = 0.75;
    const lensRotationNarrow = 90;
    const textureDetail = 1.5;
    const panelWidthMax = 0.78;
    const narrowBreakpoint = 768;
    const repeats = 4;
    const ease = 0.09;
    const wheelSpeed = 1.4;
    const dragSpeed = 1.6;
    const touchSpeed = 1;
    const touchEase = 0.22;
    const friction = 0.865;
    const snapIdle = 120;
    const snapEase = 0.05;
    const shrinkMax = 60;
    const shrinkAttack = 0.25;
    const shrinkDecay = 0.06;
    const clickSlop = 6;
    const touchClickSlop = 12;
    const flickIdle = 90;

    const setup = () => {
      const total = items.length;
      let W = Math.max(1, mount.clientWidth);
      let H = Math.max(1, mount.clientHeight);
      let narrow = W < narrowBreakpoint;
      let panelH = 0;
      let renderer: THREE.WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, canvas: mount });
      } catch {
        return undefined;
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(W, H, false);
      renderer.setClearColor(toColor(backgroundOf(wrapper), "#ffffff", wrapper), 1);
      const scene = new THREE.Scene();
      const camera = new THREE.OrthographicCamera(-W / 2, W / 2, H / 2, -H / 2, -100, 100);
      camera.position.z = 10;
      const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();
      const sources: { tex: THREE.Texture | null; aspect: number }[] = items.map(() => ({ tex: null, aspect: 1 }));
      const loader = new THREE.TextureLoader();
      loader.setCrossOrigin("anonymous");
      let disposed = false;

      const measurePanel = () => {
        let widest = 1;
        for (let i = 0; i < sources.length; i++) widest = Math.max(widest, sources[i].aspect);
        panelH = Math.min(H * panelHeight, (W * panelWidthMax) / widest);
      };
      measurePanel();

      const fitToPanel = (image: HTMLImageElement) => {
        const cap = Math.round(panelH * Math.min(window.devicePixelRatio || 1, 2) * textureDetail);
        const height = image.naturalHeight || image.height;
        const width = image.naturalWidth || image.width;
        if (!height || height <= cap) return image;
        const scaled = document.createElement("canvas");
        scaled.width = Math.max(1, Math.round(width * (cap / height)));
        scaled.height = cap;
        scaled.getContext("2d")?.drawImage(image, 0, 0, scaled.width, scaled.height);
        return scaled;
      };

      const slotWidth = (index: number) => sources[index].aspect * panelH + panelGap;
      let offsets: number[] = [];
      let totalWidth = 0;
      const recomputeTotal = () => {
        offsets = [];
        let acc = 0;
        for (let i = 0; i < sources.length; i++) {
          offsets.push(acc);
          acc += slotWidth(i);
        }
        totalWidth = acc;
      };
      recomputeTotal();
      const slotCenter = (index: number) => offsets[index] + slotWidth(index) / 2 - panelGap / 2;
      const centerForIndex = (index: number) => {
        const loop = Math.floor(index / total);
        const s = ((index % total) + total) % total;
        return slotCenter(s) + loop * totalWidth;
      };
      const nearestIndex = (value: number) => {
        if (!totalWidth) return 0;
        let best = 0;
        let bestDist = Infinity;
        for (let i = 0; i < total; i++) {
          const center = slotCenter(i);
          const k = Math.round((value - center) / totalWidth);
          const dist = Math.abs(center + k * totalWidth - value);
          if (dist < bestDist) {
            bestDist = dist;
            best = i + k * total;
          }
        }
        return best;
      };
      const sourceIndex = (value: number) => ((nearestIndex(value) % total) + total) % total;

      let scroll = centerForIndex(0);
      let target = scroll;
      let userInteracted = false;
      let velocity = 0;
      let prevScroll = 0;
      let scrollEnergy = 0;
      let lastInput = performance.now();
      let snapped = false;
      let lastCenter = -1;

      items.forEach((item, i) => {
        loader.load(item.image, (tex) => {
          if (disposed) {
            tex.dispose();
            return;
          }
          const img = tex.image as HTMLImageElement;
          if (!img.naturalWidth || !img.naturalHeight) return;
          sources[i].aspect = img.naturalWidth / img.naturalHeight;
          measurePanel();
          tex.image = fitToPanel(img) as HTMLImageElement;
          tex.minFilter = THREE.LinearMipmapLinearFilter;
          tex.magFilter = THREE.LinearFilter;
          tex.generateMipmaps = true;
          tex.anisotropy = maxAnisotropy;
          tex.colorSpace = THREE.SRGBColorSpace;
          tex.needsUpdate = true;
          sources[i].tex = tex;
          recomputeTotal();
          if (!userInteracted) {
            scroll = centerForIndex(0);
            target = scroll;
          }
        });
      });

      const panelGeometry = new THREE.PlaneGeometry(1, 1);
      const pool: { mesh: THREE.Mesh; mat: THREE.MeshBasicMaterial; srcIndex: number; bound: boolean }[] = [];
      for (let r = 0; r < repeats; r++) {
        for (let i = 0; i < total; i++) {
          const mat = new THREE.MeshBasicMaterial({ color: 0xdddddd, transparent: true });
          const mesh = new THREE.Mesh(panelGeometry, mat);
          mesh.visible = false;
          scene.add(mesh);
          pool.push({ mesh, mat, srcIndex: i, bound: false });
        }
      }

      const dpr = renderer.getPixelRatio() || 1;
      const bufferW = () => Math.max(1, Math.round(W * dpr));
      const bufferH = () => Math.max(1, Math.round(H * dpr));
      const wideW = () => bufferW() + 2 * Math.ceil(bufferW() * sideRoom);
      const rt = new THREE.WebGLRenderTarget(wideW(), bufferH());
      const widenCamera = () => {
        const reach = (W / 2) * (wideW() / bufferW());
        camera.left = -reach;
        camera.right = reach;
        camera.top = H / 2;
        camera.bottom = -H / 2;
        camera.updateProjectionMatrix();
      };
      widenCamera();
      const lensScene = new THREE.Scene();
      const lensCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
      const ringColor = lensColor ?? (getComputedStyle(wrapper).getPropertyValue("--accent").trim() || "#8fd0ff");
      const lensUniforms = {
        uTex: { value: rt.texture },
        uInner: { value: bufferW() / wideW() },
        uCenter: { value: new THREE.Vector2(0.5, 0.5) },
        uSizeX: { value: (narrow ? lensWidthNarrow : lensWidth) * (W / H) },
        uSizeY: { value: (narrow ? lensHeightNarrow : lensHeight) * (W / H) },
        uRotation: { value: ((narrow ? lensRotationNarrow : lensRotation) * Math.PI) / 180 },
        uAspect: { value: W / H },
        uZoom: { value: 0.4 },
        uDispersion: { value: 11 },
        uGlow: { value: 4 },
        uWhiteGlow: { value: 0.1 },
        uNovaSize: { value: 12 },
        uBlueRing: { value: 1 },
        uRingRadius: { value: 0.49 },
        uRingWidth: { value: 0.01 },
        uShimmer: { value: 1 },
        uShimmerFreq: { value: 12 },
        uShimmerSpeed: { value: 3.5 },
        uShimmerDepth: { value: 0.12 },
        uTime: { value: 0 },
        uRimStart: { value: 0.578 },
        uRimTangential: { value: 0.3 },
        uRimFreq1: { value: 2 },
        uRimFreq2: { value: 1 },
        uBlueColor: { value: toColor(ringColor, "#8fd0ff", wrapper) },
        uRimLine: { value: 1 },
        uRimLinePos: { value: 0.488 },
        uRimLineWidth: { value: 0.003 },
        uVignette: { value: 0 },
        uVignetteSize: { value: 0.3 },
        uSamples: { value: 16 },
      };
      const lensMat = new THREE.ShaderMaterial({ uniforms: lensUniforms, vertexShader, fragmentShader });
      const lensQuad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), lensMat);
      lensScene.add(lensQuad);

      const applyLook = () => {
        renderer.setClearColor(toColor(backgroundOf(wrapper), "#ffffff", wrapper), 1);
        const current = sourceIndex(scroll);
        measurePanel();
        recomputeTotal();
        scroll = centerForIndex(current);
        target = scroll;
        lensUniforms.uAspect.value = W / H;
        lensUniforms.uSizeX.value = (narrow ? lensWidthNarrow : lensWidth) * (W / H);
        lensUniforms.uSizeY.value = (narrow ? lensHeightNarrow : lensHeight) * (W / H);
        lensUniforms.uRotation.value = ((narrow ? lensRotationNarrow : lensRotation) * Math.PI) / 180;
      };

      type PanelRect = { left: number; right: number; top: number; bottom: number; poolIdx: number; srcIndex: number; centerX: number };
      let panelRects: PanelRect[] = [];
      let centeredPanel: { srcIndex: number; poolIdx: number } | null = null;
      const layout = () => {
        panelRects = [];
        centeredPanel = null;
        let centeredDist = Infinity;
        const half = W * (0.5 + sideRoom);
        pool.forEach((p, poolIdx) => {
          const rep = Math.floor(poolIdx / total);
          const i = p.srcIndex;
          const src = sources[i];
          let x = slotCenter(i) - scroll;
          x = ((x % totalWidth) + totalWidth) % totalWidth;
          x += (rep - Math.floor(repeats / 2)) * totalWidth;
          if (x > half + totalWidth) x -= totalWidth * repeats;
          const centerX = x;
          if (Math.abs(centerX) > half + slotWidth(i)) {
            p.mesh.visible = false;
            return;
          }
          const shrink = 1 - 0.25 * scrollEnergy;
          const h = panelH * shrink;
          const w = src.aspect * panelH * shrink;
          if (src.tex && !p.bound) {
            p.mat.map = src.tex;
            p.mat.color.set(0xffffff);
            p.mat.needsUpdate = true;
            p.bound = true;
          }
          p.mesh.visible = true;
          p.mesh.position.set(centerX, 0, 0);
          p.mesh.scale.set(w, h, 1);
          const sx = centerX + W / 2;
          const sy = H / 2;
          panelRects.push({ left: sx - w / 2, right: sx + w / 2, top: sy - h / 2, bottom: sy + h / 2, poolIdx, srcIndex: i, centerX });
          if (Math.abs(centerX) < centeredDist) {
            centeredDist = Math.abs(centerX);
            centeredPanel = { srcIndex: i, poolIdx };
          }
        });
      };

      const el = mount;
      el.style.touchAction = wheel === "all" ? "none" : "pan-y";
      const rectOf = (px: number, py: number) => {
        const bounds = el.getBoundingClientRect();
        const x = px - bounds.left;
        const y = py - bounds.top;
        for (let i = 0; i < panelRects.length; i++) {
          const r = panelRects[i];
          if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) return r;
        }
        return null;
      };

      let dragging = false;
      let dragPointerId: number | null = null;
      let dragLastX = 0;
      let dragDist = 0;
      let dragVel = 0;
      let dragMoveT = 0;
      let suppressClick = false;
      let dragPointerType = "mouse";
      let lastPointerX = NaN;
      let lastPointerY = NaN;
      let pointerInside = false;
      let lastPointerType = "mouse";
      const setHover = (on: boolean) => {
        el.style.cursor = dragging ? "grabbing" : on ? "grab" : "";
      };
      const refreshHover = () => {
        if (!pointerInside || lastPointerType !== "mouse") return;
        if (!Number.isFinite(lastPointerX)) return;
        setHover(rectOf(lastPointerX, lastPointerY) !== null);
      };
      const onWheel = (e: WheelEvent) => {
        if (wheel === "off") return;
        const sideways = Math.abs(e.deltaX) > Math.abs(e.deltaY);
        if (wheel === "horizontal" && !sideways) return;
        e.preventDefault();
        userInteracted = true;
        target += (sideways ? e.deltaX : e.deltaY) * wheelSpeed;
        lastInput = performance.now();
        snapped = false;
      };
      const onPointerDown = (e: PointerEvent) => {
        suppressClick = false;
        if (dragging) return;
        if (e.button !== 0 && e.pointerType === "mouse") return;
        dragging = true;
        dragPointerId = e.pointerId;
        dragPointerType = e.pointerType || "mouse";
        try {
          el.setPointerCapture(e.pointerId);
        } catch {
          dragPointerId = e.pointerId;
        }
        dragLastX = e.clientX;
        lastPointerX = e.clientX;
        lastPointerY = e.clientY;
        dragDist = 0;
        dragVel = 0;
        dragMoveT = performance.now();
        setHover(false);
        velocity = 0;
        userInteracted = true;
        snapped = false;
        lastInput = dragMoveT;
      };
      const onPointerMove = (e: PointerEvent) => {
        if (dragging && e.pointerId === dragPointerId) {
          const sens = dragPointerType === "mouse" ? dragSpeed : touchSpeed;
          const dx = e.clientX - dragLastX;
          dragLastX = e.clientX;
          dragDist += Math.abs(dx);
          target -= dx * sens;
          dragVel = dragVel * 0.6 + -dx * sens * 0.4;
          dragMoveT = performance.now();
          lastInput = dragMoveT;
          snapped = false;
        }
        lastPointerX = e.clientX;
        lastPointerY = e.clientY;
        lastPointerType = e.pointerType || "mouse";
        pointerInside = true;
        if (e.pointerType !== "mouse") return;
        setHover(rectOf(e.clientX, e.clientY) !== null);
      };
      const onPointerUp = (e: PointerEvent) => {
        if (!dragging) return;
        if (dragPointerId !== null && e.pointerId !== dragPointerId) return;
        dragging = false;
        if (dragPointerId !== null) {
          if (el.hasPointerCapture(dragPointerId)) el.releasePointerCapture(dragPointerId);
          dragPointerId = null;
        }
        velocity = performance.now() - dragMoveT > flickIdle ? 0 : dragVel;
        dragVel = 0;
        lastInput = performance.now();
        snapped = false;
        suppressClick = dragDist > (dragPointerType === "mouse" ? clickSlop : touchClickSlop);
        if (dragPointerType === "mouse") setHover(rectOf(lastPointerX, lastPointerY) !== null);
        else setHover(false);
      };
      const onEnter = (e: PointerEvent) => {
        pointerInside = true;
        lastPointerType = e.pointerType || "mouse";
      };
      const onLeave = () => {
        pointerInside = false;
        setHover(false);
      };
      const followLink = (srcIndex: number, e: MouseEvent) => {
        const node = itemRefs.current[srcIndex];
        if (!(node instanceof HTMLAnchorElement) || !node.href) return;
        if (e.metaKey || e.ctrlKey || e.shiftKey || node.target === "_blank") {
          window.open(node.href, node.target || "_blank", "noopener");
          return;
        }
        node.click();
      };
      const onClick = (e: MouseEvent) => {
        if (suppressClick) {
          suppressClick = false;
          return;
        }
        const hit = rectOf(e.clientX, e.clientY);
        if (!hit) return;
        if (centeredPanel && hit.poolIdx === centeredPanel.poolIdx) {
          followLink(hit.srcIndex, e);
          return;
        }
        userInteracted = true;
        velocity = 0;
        target = centerForIndex(nearestIndex(scroll + hit.centerX));
        snapped = true;
        setHover(false);
      };

      goRef.current = (step) => {
        userInteracted = true;
        velocity = 0;
        target = centerForIndex(nearestIndex(target) + step);
        snapped = true;
      };

      el.addEventListener("wheel", onWheel, { passive: false });
      el.addEventListener("pointerdown", onPointerDown);
      el.addEventListener("pointermove", onPointerMove);
      el.addEventListener("pointerup", onPointerUp);
      el.addEventListener("pointercancel", onPointerUp);
      el.addEventListener("pointerenter", onEnter);
      el.addEventListener("pointerleave", onLeave);
      el.addEventListener("click", onClick);

      let raf = 0;
      let visible = true;
      const tick = () => {
        if (!dragging) {
          target += velocity;
          velocity *= friction;
          if (Math.abs(velocity) < 0.05) velocity = 0;
          if (!snapped && performance.now() - lastInput > snapIdle) {
            target = centerForIndex(nearestIndex(scroll));
            snapped = true;
          }
        }
        const follow = dragging && dragPointerType !== "mouse" ? touchEase : snapped ? snapEase : ease;
        scroll += (target - scroll) * follow;
        const ci = sourceIndex(scroll);
        if (ci !== lastCenter) {
          lastCenter = ci;
          setActive(ci);
        }
        const rawSpeed = scroll - prevScroll;
        prevScroll = scroll;
        const norm = Math.min(1, Math.abs(rawSpeed) / Math.max(1, shrinkMax));
        const k = norm > scrollEnergy ? shrinkAttack : shrinkDecay;
        scrollEnergy += (norm - scrollEnergy) * k;
        layout();
        refreshHover();
        lensUniforms.uTime.value = performance.now() * 0.001;
        renderer.setRenderTarget(rt);
        renderer.render(scene, camera);
        renderer.setRenderTarget(null);
        renderer.render(lensScene, lensCam);
        raf = visible ? requestAnimationFrame(tick) : 0;
      };

      const viewObserver = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (visible && !raf) tick();
      });
      viewObserver.observe(mount);

      const onResize = () => {
        const nextW = mount.clientWidth;
        const nextH = mount.clientHeight;
        if (!nextW || !nextH) return;
        W = nextW;
        H = nextH;
        renderer.setSize(W, H, false);
        widenCamera();
        rt.setSize(wideW(), bufferH());
        lensUniforms.uInner.value = bufferW() / wideW();
        narrow = W < narrowBreakpoint;
        applyLook();
      };
      const resizeObserver = new ResizeObserver(onResize);
      resizeObserver.observe(mount);
      setCanvasOn(true);
      tick();

      return () => {
        disposed = true;
        cancelAnimationFrame(raf);
        resizeObserver.disconnect();
        viewObserver.disconnect();
        el.removeEventListener("wheel", onWheel);
        el.removeEventListener("pointerdown", onPointerDown);
        el.removeEventListener("pointermove", onPointerMove);
        el.removeEventListener("pointerup", onPointerUp);
        el.removeEventListener("pointercancel", onPointerUp);
        el.removeEventListener("pointerenter", onEnter);
        el.removeEventListener("pointerleave", onLeave);
        el.removeEventListener("click", onClick);
        el.style.cursor = "";
        renderer.dispose();
        rt.dispose();
        lensQuad.geometry.dispose();
        lensMat.dispose();
        panelGeometry.dispose();
        pool.forEach((p) => p.mat.dispose());
        sources.forEach((s) => s.tex?.dispose());
        setCanvasOn(false);
      };
    };

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => setup());
    return () => mm.revert();
  }, [items, wheel, lensColor]);

  useEffect(() => {
    const el = captionRef.current;
    if (!el || !canvasOn) return;
    const tween = gsap.fromTo(el, { yPercent: 20, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.35, ease: "power3.out" });
    return () => {
      tween.kill();
    };
  }, [active, canvasOn]);

  const current = items[active] ?? items[0];

  return (
    <section
      aria-label={ariaLabel ?? title}
      className={cn("py-[var(--section-space)] bg-background text-foreground overflow-hidden", className)}
    >
      <div className="w-[var(--container)] mx-auto">
        <div className="mb-8 md:mb-10 max-w-3xl">
          {tag && (
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border/80 bg-card/80 px-3.5 py-1 text-[length:var(--text-label)] font-medium text-foreground shadow-xs backdrop-blur-sm">
              <ShieldCheck className="h-4 w-4 text-accent" />
              <span>{tag}</span>
            </div>
          )}
          <MakroTitle
            tag="h2"
            text={title}
            highlight={highlight}
            className="font-heading font-serif text-[length:var(--text-h2)] font-normal tracking-tight text-foreground"
          />
          {description && (
            <p className="mt-3 max-w-2xl text-[length:var(--text-body-lg)] font-sans text-muted-foreground leading-relaxed">
              {description}
            </p>
          )}
        </div>

        <div
          ref={wrapperRef}
          className="relative h-[500px] md:h-[580px] w-full overflow-hidden rounded-[var(--radius-card)] border border-border bg-card shadow-lg"
        >
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className={cn(
              "absolute inset-0 block size-full select-none [-webkit-tap-highlight-color:transparent] [-webkit-touch-callout:none]",
              !canvasOn && "invisible"
            )}
          />
          <div
            className={cn(
              "absolute inset-0 flex snap-x snap-mandatory items-center justify-start gap-6 overflow-x-auto p-6 md:p-8",
              canvasOn && "sr-only"
            )}
          >
            {items.map((item, i) => {
              const body = (
                <div className="group relative flex flex-col overflow-hidden rounded-[var(--radius-image)] border border-border bg-card p-3 transition-transform duration-300 hover:-translate-y-1">
                  <img
                    src={item.image}
                    alt={item.alt ?? item.title}
                    crossOrigin="anonymous"
                    draggable={false}
                    className="h-[300px] w-[360px] object-cover rounded-[calc(var(--radius-image)-4px)]"
                  />
                  <div className="mt-3 p-2">
                    <p className="font-heading font-serif text-[length:var(--text-h3)] font-medium text-foreground leading-tight">
                      {item.title}
                    </p>
                    {item.subtitle && (
                      <p className="mt-1 text-[length:var(--text-small)] font-sans text-muted-foreground">
                        {item.subtitle}
                      </p>
                    )}
                  </div>
                </div>
              );
              return item.href ? (
                <a
                  key={i}
                  href={item.href}
                  ref={(node) => {
                    itemRefs.current[i] = node;
                  }}
                  className="flex-none snap-center"
                >
                  {body}
                </a>
              ) : (
                <div
                  key={i}
                  ref={(node) => {
                    itemRefs.current[i] = node;
                  }}
                  className="flex-none snap-center"
                >
                  {body}
                </div>
              );
            })}
          </div>

          {canvasOn && current && (
            <>
              <div
                ref={captionRef}
                aria-live="polite"
                className="pointer-events-none absolute left-1/2 top-6 z-20 -translate-x-1/2 px-6 py-2.5 rounded-full bg-card/85 backdrop-blur-md border border-border/70 shadow-md text-center max-w-[90vw]"
              >
                <p className="font-heading font-serif text-[length:var(--text-body-lg)] font-medium text-foreground leading-tight">
                  {current.title}
                </p>
                {current.subtitle && (
                  <p className="text-[length:var(--text-small)] font-sans text-muted-foreground mt-0.5">
                    {current.subtitle}
                  </p>
                )}
              </div>

              <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-3 px-4 py-2 rounded-full bg-card/85 backdrop-blur-md border border-border/70 shadow-md">
                <button
                  type="button"
                  aria-label="Previous slide"
                  onClick={() => goRef.current(-1)}
                  className="group/ctrl flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform duration-200 hover:scale-105 active:scale-95 shadow-xs"
                >
                  <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover/ctrl:-translate-x-0.5" />
                </button>
                <p className="min-w-[4rem] text-center font-mono text-[length:var(--text-label)] font-medium text-foreground tabular-nums select-none">
                  {`${String(active + 1).padStart(2, "0")} / ${String(items.length).padStart(2, "0")}`}
                </p>
                <button
                  type="button"
                  aria-label="Next slide"
                  onClick={() => goRef.current(1)}
                  className="group/ctrl flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform duration-200 hover:scale-105 active:scale-95 shadow-xs"
                >
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/ctrl:translate-x-0.5" />
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
