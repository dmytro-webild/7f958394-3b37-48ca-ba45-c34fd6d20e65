"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import * as THREE from "three";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { frameBudget } from "@/components/kit/frameBudget";
import { BEAD_FRAGMENT, BEAD_VERTEX, BeadCloud, StirField } from "@/components/kit/beadCloud";
import MakroTitle from "@/components/kit/MakroTitle";
import Media from "@/components/kit/Media";
import "./markerReveal.css";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type ParticleShape = "screen" | "code" | "pen" | "bag" | "chart" | "globe";

export type ParticleBentoItem = {
  tag?: string;
  title: string;
  description?: string;
  tags?: string[];
  shape?: ParticleShape;
  imageSrc?: string;
  imageAlt?: string;
};

export type ParticleBentoProps = {
  items: ParticleBentoItem[];
  tag?: string;
  title?: string;
  description?: string;
  backgroundImageSrc?: string;
  primaryButton?: { text: string; href: string };
  secondaryButton?: { text: string; href: string };
  ariaLabel?: string;
  className?: string;
  still?: boolean;
};

const ease = [0.22, 1, 0.36, 1] as const;
const reveal = { type: "spring", bounce: 0.2, duration: 1 } as const;

const TINTED_FRAGMENT = `uniform vec3 uTint;\n${BEAD_FRAGMENT.replace("vec3(0.88, 0.885, 0.89)", "uTint")}`;

const DRAW: Record<ParticleShape, (ctx: CanvasRenderingContext2D) => void> = {
  screen: (ctx) => {
    ctx.lineWidth = 30;
    ctx.beginPath();
    ctx.roundRect(56, 96, 400, 320, 40);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(56, 168);
    ctx.lineTo(456, 168);
    ctx.stroke();
    [108, 148, 188].forEach((x) => {
      ctx.beginPath();
      ctx.arc(x, 132, 12, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.beginPath();
    ctx.roundRect(104, 212, 150, 160, 18);
    ctx.roundRect(282, 212, 126, 66, 16);
    ctx.roundRect(282, 300, 126, 72, 16);
    ctx.fill();
  },
  code: (ctx) => {
    ctx.lineWidth = 40;
    ctx.beginPath();
    ctx.moveTo(186, 140);
    ctx.lineTo(82, 256);
    ctx.lineTo(186, 372);
    ctx.moveTo(326, 140);
    ctx.lineTo(430, 256);
    ctx.lineTo(326, 372);
    ctx.moveTo(292, 104);
    ctx.lineTo(220, 408);
    ctx.stroke();
  },
  pen: (ctx) => {
    ctx.beginPath();
    ctx.moveTo(256, 58);
    ctx.lineTo(392, 258);
    ctx.quadraticCurveTo(330, 370, 256, 456);
    ctx.quadraticCurveTo(182, 370, 120, 258);
    ctx.closePath();
    ctx.fill();
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(256, 250, 32, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 16;
    ctx.beginPath();
    ctx.moveTo(256, 280);
    ctx.lineTo(256, 460);
    ctx.stroke();
    ctx.globalCompositeOperation = "source-over";
  },
  bag: (ctx) => {
    ctx.beginPath();
    ctx.roundRect(104, 188, 304, 268, 34);
    ctx.fill();
    ctx.lineWidth = 30;
    ctx.beginPath();
    ctx.arc(256, 196, 84, Math.PI, 0);
    ctx.stroke();
  },
  chart: (ctx) => {
    ctx.beginPath();
    ctx.roundRect(84, 334, 76, 112, 12);
    ctx.roundRect(190, 276, 76, 170, 12);
    ctx.roundRect(296, 206, 76, 240, 12);
    ctx.fill();
    ctx.lineWidth = 26;
    ctx.beginPath();
    ctx.moveTo(84, 250);
    ctx.lineTo(210, 160);
    ctx.lineTo(290, 206);
    ctx.lineTo(414, 92);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(448, 62);
    ctx.lineTo(446, 152);
    ctx.lineTo(360, 66);
    ctx.closePath();
    ctx.fill();
  },
  globe: (ctx) => {
    ctx.lineWidth = 26;
    ctx.beginPath();
    ctx.arc(256, 256, 180, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(256, 256, 78, 180, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(76, 256);
    ctx.lineTo(436, 256);
    ctx.moveTo(110, 166);
    ctx.lineTo(402, 166);
    ctx.moveTo(110, 346);
    ctx.lineTo(402, 346);
    ctx.stroke();
  },
};

const DEFAULT_SHAPES: ParticleShape[] = ["screen", "code", "pen", "chart", "bag", "globe"];

function makeShapeGeometry(shape: ParticleShape, count: number, width: number) {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return new THREE.BufferGeometry();

  const paint = () => {
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, size, size);
    ctx.fillStyle = "#fff";
    ctx.strokeStyle = "#fff";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    DRAW[shape](ctx);
  };
  paint();
  const mask = ctx.getImageData(0, 0, size, size).data;
  ctx.filter = "blur(14px)";
  paint();
  ctx.filter = "none";
  const height = ctx.getImageData(0, 0, size, size).data;

  const filled: number[] = [];
  for (let i = 0; i < size * size; i++) if (mask[i * 4] > 128) filled.push(i);

  if (filled.length === 0) return new THREE.BufferGeometry();

  const positions = new Float32Array(count * 3);
  const scatter = new Float32Array(count * 3);
  const randoms = new Float32Array(count);
  const scale = width / size;
  for (let i = 0; i < count; i++) {
    const px = filled[Math.floor(Math.random() * filled.length)];
    const x = (px % size) + Math.random() - 0.5;
    const y = Math.floor(px / size) + Math.random() - 0.5;
    const h = height[px * 4] / 255;
    positions[i * 3] = (x - size / 2) * scale;
    positions[i * 3 + 1] = (size / 2 - y) * scale;
    positions[i * 3 + 2] = (Math.random() * 2 - 1) * Math.sqrt(h) * width * 0.08;
    const a = Math.random() * Math.PI * 2;
    const r = Math.sqrt(Math.random()) * width * 0.9;
    scatter[i * 3] = Math.cos(a) * r;
    scatter[i * 3 + 1] = Math.sin(a) * r * 0.7;
    scatter[i * 3 + 2] = (Math.random() - 0.5) * width;
    randoms[i] = Math.random();
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("aScatter", new THREE.BufferAttribute(scatter, 3));
  geometry.setAttribute("aRandom", new THREE.BufferAttribute(randoms, 1));
  geometry.computeBoundingSphere();
  return geometry;
}

export default function ParticleBento({
  items,
  tag,
  title,
  description,
  backgroundImageSrc,
  primaryButton,
  secondaryButton,
  ariaLabel,
  className,
  still = false,
}: ParticleBentoProps) {
  const gridRef = useRef<HTMLDivElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const slotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const host = hostRef.current;
    const grid = gridRef.current;
    if (!host || !grid || items.length === 0) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return;
    }
    const budget = frameBudget();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let dpr = Math.min(window.devicePixelRatio, 1.75);
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x000000, 0);
    host.appendChild(renderer.domElement);
    renderer.domElement.style.cssText = "width:100%;height:100%;display:block";
    renderer.setScissorTest(true);

    // Glowing cyan/accent tint for dark background theme
    const tint = new THREE.Color(0x8f, 0xd0, 0xff);

    const isMobile = window.innerWidth < 768;
    const SHAPE_W = 3.1;
    const makeShape = (item: ParticleBentoItem, idx: number) => {
      const shapeType: ParticleShape = item.shape ?? DEFAULT_SHAPES[idx % DEFAULT_SHAPES.length];
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 50);
      camera.position.z = 6.5;
      const geometry = makeShapeGeometry(shapeType, isMobile ? 3200 : items.length > 3 ? 3800 : 5200, SHAPE_W);
      const posAttr = geometry.attributes.position as THREE.BufferAttribute | undefined;
      if (!posAttr) {
        return null;
      }
      const home = (posAttr.array as Float32Array).slice();
      const cloud = new BeadCloud(
        home,
        (geometry.attributes.aScatter as THREE.BufferAttribute).array as Float32Array,
        (geometry.attributes.aRandom as THREE.BufferAttribute).array as Float32Array,
        3,
      );
      const depth = new Float32Array(cloud.count);
      for (let k = 0; k < cloud.count; k++) depth[k] = home[k * 3 + 2];
      geometry.setAttribute("aDepth", new THREE.BufferAttribute(depth, 1));
      const positions = new THREE.BufferAttribute(cloud.pos, 3);
      positions.setUsage(THREE.DynamicDrawUsage);
      geometry.setAttribute("position", positions);
      const material = new THREE.ShaderMaterial({
        vertexShader: BEAD_VERTEX,
        fragmentShader: TINTED_FRAGMENT,
        uniforms: {
          uSize: { value: 0.042 },
          uScale: { value: 1 },
          uForm: { value: 0 },
          uDepthTone: { value: 1.2 },
          uTime: { value: 0 },
          uDrift: { value: reduce ? 0 : 0.01 },
          uAlpha: { value: 1 },
          uTint: { value: tint },
        },
        transparent: true,
      });
      const points = new THREE.Points(geometry, material);
      points.frustumCulled = false;
      const group = new THREE.Group();
      group.add(points);
      scene.add(group);
      return {
        scene,
        camera,
        geometry,
        material,
        points,
        group,
        cloud,
        positions,
        field: new StirField(),
        ndc: new THREE.Vector2(9, 9),
        inside: false,
        seenAt: -1,
      };
    };

    type ShapeObj = NonNullable<ReturnType<typeof makeShape>>;
    const shapes: (ShapeObj | null)[] = [];
    let buildTimer = 0;
    const build = (i: number) => {
      shapes[i] = makeShape(items[i], i);
      if (i + 1 < items.length) buildTimer = window.setTimeout(() => build(i + 1), 0);
    };
    build(0);

    const rects: { x: number; y: number; w: number; h: number }[] = [];
    const near: boolean[] = [];
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio, 1.75) * budget.scale();
      renderer.setPixelRatio(dpr);
      renderer.setSize(grid.clientWidth, grid.clientHeight, false);
      const g = grid.getBoundingClientRect();
      slotRefs.current.forEach((slot, i) => {
        if (!slot) return;
        const r = slot.getBoundingClientRect();
        rects[i] = { x: r.left - g.left, y: g.bottom - r.bottom, w: r.width, h: r.height };
      });
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(grid);

    const listeners: Array<() => void> = [];
    slotRefs.current.forEach((slot, i) => {
      const card = slot?.closest("article") || slot?.closest("li");
      if (!slot || !card) return;
      const move = (e: PointerEvent) => {
        const shape = shapes[i];
        if (!shape) return;
        const r = slot.getBoundingClientRect();
        shape.ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
        shape.inside = true;
      };
      const leave = () => {
        const shape = shapes[i];
        if (!shape) return;
        shape.inside = false;
        shape.ndc.set(9, 9);
      };
      card.addEventListener("pointermove", move as EventListener);
      card.addEventListener("pointerleave", leave);
      listeners.push(() => {
        card.removeEventListener("pointermove", move as EventListener);
        card.removeEventListener("pointerleave", leave);
      });
    });

    let visible = false;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { rootMargin: "0px 0px 60% 0px" });
    io.observe(grid);
    const slotIo = new IntersectionObserver(
      (entries) => entries.forEach((e) => (near[slotRefs.current.indexOf(e.target as HTMLDivElement)] = e.isIntersecting)),
      { rootMargin: "0px 0px 60% 0px" },
    );
    slotRefs.current.forEach((slot) => slot && slotIo.observe(slot));

    let lost = false;
    let lastDrawn = -1;
    const canvasEl = renderer.domElement;
    const onLost = (e: Event) => {
      e.preventDefault();
      lost = true;
    };
    const onRestored = () => {
      lost = false;
      lastDrawn = -1;
    };
    canvasEl.addEventListener("webglcontextlost", onLost);
    canvasEl.addEventListener("webglcontextrestored", onRestored);

    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!visible || lost || document.hidden) {
        lastDrawn = -1;
        return;
      }
      if (lastDrawn > 0 && budget.measure(now - lastDrawn)) resize();
      lastDrawn = now;

      shapes.forEach((shape, i) => {
        if (!shape) return;
        const r = rects[i];
        if (!r || !near[i] || r.w === 0) return;

        if (shape.seenAt < 0) shape.seenAt = now;
        const u = shape.material.uniforms;
        const form = reduce ? 1 : Math.min(1, (now - shape.seenAt) / 700);
        u.uForm.value = form;

        shape.camera.aspect = r.w / r.h;
        shape.camera.position.z = Math.max(6.5, 6.5 / Math.min(1, shape.camera.aspect * 1.1));
        shape.camera.updateProjectionMatrix();
        shape.camera.updateMatrixWorld();
        u.uScale.value = (r.h * dpr) / (2 * Math.tan(THREE.MathUtils.degToRad(shape.camera.fov / 2)));

        if (!reduce && !still) shape.group.rotation.set(Math.sin(now / 2300 + i) * 0.08, Math.sin(now / 2900 + i * 1.7) * 0.22, 0);
        shape.group.updateMatrixWorld(true);

        shape.field.update(dt, shape.inside && form > 0.6 ? { u: (shape.ndc.x + 1) / 2, v: (shape.ndc.y + 1) / 2 } : null, shape.camera.aspect);
        const viewH = 2 * shape.camera.position.z * Math.tan(THREE.MathUtils.degToRad(shape.camera.fov / 2));
        u.uTime.value = still ? 0 : now / 1000;
        if (shape.cloud.step(dt, now, shape.field, shape.points, shape.camera, { x: viewH * shape.camera.aspect, y: viewH }, form)) {
          shape.positions.needsUpdate = true;
        }

        renderer.setViewport(r.x, r.y, r.w, r.h);
        renderer.setScissor(r.x, r.y, r.w, r.h);
        renderer.render(shape.scene, shape.camera);
      });
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(buildTimer);
      listeners.forEach((off) => off());
      canvasEl.removeEventListener("webglcontextlost", onLost);
      canvasEl.removeEventListener("webglcontextrestored", onRestored);
      ro.disconnect();
      io.disconnect();
      slotIo.disconnect();
      shapes.forEach((s) => {
        if (!s) return;
        s.geometry.dispose();
        s.material.dispose();
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [items, still]);

  const wash = backgroundImageSrc;

  return (
    <section aria-label={ariaLabel || title || tag || "Services"} className={cn("relative bg-background py-[calc(var(--section-space)/2)] text-foreground", className)}>
      <div className="relative isolate mx-[var(--panel-inset)] overflow-hidden rounded-[var(--radius-card)] bg-deep py-[var(--section-space)] text-white">
        {wash && (
          <>
            <Media
              src={wash}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              data-wash=""
              className="pointer-events-none absolute inset-0 -z-2 size-full scale-[1.4] object-cover blur-[56px] saturate-[0.6]"
            />
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-1 bg-linear-to-b from-black/60 via-black/40 to-black/65" />
          </>
        )}

        <div className="mx-auto mb-[clamp(2.5rem,5vw,4rem)] flex w-[var(--container)] flex-col items-center text-center">
          {tag && (
            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={reveal}
              className="mb-[20px] whitespace-nowrap rounded-full px-[14px] py-[6px] text-[length:var(--text-label)] leading-[1.5] bg-white/10 text-white"
            >
              {tag}
            </motion.p>
          )}

          {title && (
            <MakroTitle text={title} className="max-w-[18ch] text-[length:var(--text-h1)] leading-[1.2] font-[family-name:var(--font-heading)]" />
          )}

          {description && (
            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={{ ...reveal, delay: 0.15 }}
              className="mt-[16px] max-w-[36rem] text-[length:var(--text-body-lg)] leading-[1.5] text-white/70 text-balance"
            >
              {description}
            </motion.p>
          )}

          {(primaryButton || secondaryButton) && (
            <div className="mt-8 flex flex-wrap gap-4">
              {primaryButton && (
                <a href={primaryButton.href} className="btn-primary inline-flex h-11 items-center justify-center rounded-[var(--radius-button)] bg-primary px-6 text-[length:var(--text-body)] font-medium text-primary-foreground shadow-sm transition-transform hover:scale-[1.02]">
                  {primaryButton.text}
                </a>
              )}
              {secondaryButton && (
                <a href={secondaryButton.href} className="btn-secondary inline-flex h-11 items-center justify-center rounded-[var(--radius-button)] bg-white/10 px-6 text-[length:var(--text-body)] font-medium text-white backdrop-blur-md transition-transform hover:scale-[1.02]">
                  {secondaryButton.text}
                </a>
              )}
            </div>
          )}
        </div>

        <div ref={gridRef} className="relative mx-auto w-[var(--container)]">
          <div ref={hostRef} className="pointer-events-none absolute inset-0 z-10" />

          <div className="grid grid-cols-1 gap-[var(--gap)] md:grid-cols-2 lg:grid-cols-3">
            {items.map((item, i) => (
              <motion.article
                key={i}
                initial={reduceMotion ? false : { opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-5%" }}
                transition={{ duration: 0.8, ease, delay: (i % 3) * 0.1 }}
                className="group relative flex flex-col overflow-hidden rounded-[var(--radius-card)] bg-deep/45 p-6 ring-1 ring-inset ring-white/10 backdrop-blur-xl transition-all duration-500 hover:ring-white/25 hover:bg-deep/60"
              >
                <div
                  ref={(el) => {
                    slotRefs.current[i] = el;
                  }}
                  className="relative aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-image)] bg-black/20"
                >
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[radial-gradient(circle,color-mix(in_srgb,var(--accent)_18%,transparent)_1px,transparent_1.5px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
                  />
                </div>

                <div className="flex flex-1 flex-col gap-3 pt-6">
                  {item.tag && (
                    <span className="w-fit rounded-full bg-accent/20 px-3 py-1 text-[length:var(--text-small)] font-medium text-accent">
                      {item.tag}
                    </span>
                  )}

                  <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] leading-[1.2] tracking-[-0.03em] text-white">
                    {item.title}
                  </h3>

                  {item.description && (
                    <p className="text-[length:var(--text-body)] leading-[1.5] text-white/75 text-balance">
                      {item.description}
                    </p>
                  )}

                  {item.tags && item.tags.length > 0 && (
                    <div className="mt-auto flex flex-wrap gap-2 pt-3">
                      {item.tags.map((t) => (
                        <span key={t} className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[length:var(--text-small)] text-white/80">
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
