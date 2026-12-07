"use client";

import ParticleBento, { type ParticleBentoItem, type ParticleShape } from "@/components/showcase/ParticleBento";

type BentoRow = {
  label: string;
  value?: string;
};

type BentoItem = {
  tag?: string;
  title: string;
  description?: string;
  imageSrc?: string;
  imageAlt?: string;
  value?: string;
  valueLabel?: string;
  rows?: BentoRow[];
  tags?: string[];
  shape?: ParticleShape;
};

type FeaturesBentoWidgetsProps = {
  ariaLabel?: string;
  tag?: string;
  title: string;
  description?: string;
  items: BentoItem[];
  backgroundImageSrc?: string;
  className?: string;
};

const SHAPES: ParticleShape[] = ["screen", "code", "pen", "chart", "bag", "globe"];

export default function FeaturesBentoWidgets({
  ariaLabel,
  tag,
  title,
  description,
  items,
  backgroundImageSrc,
  className,
}: FeaturesBentoWidgetsProps) {
  if (items.length === 0) return null;

  const particleItems: ParticleBentoItem[] = items.map((item, index) => {
    let tags = item.tags ? [...item.tags] : [];
    if (tags.length === 0 && item.rows && item.rows.length > 0) {
      tags = item.rows.map((r) => r.label);
    } else if (tags.length === 0 && item.value) {
      tags = [item.value, item.valueLabel].filter(Boolean) as string[];
    }

    return {
      tag: item.tag,
      title: item.title,
      description: item.description,
      tags: tags.length > 0 ? tags : undefined,
      shape: item.shape || SHAPES[index % SHAPES.length],
      imageSrc: item.imageSrc,
      imageAlt: item.imageAlt,
    };
  });

  return (
    <ParticleBento
      ariaLabel={ariaLabel}
      tag={tag}
      title={title}
      description={description}
      backgroundImageSrc={backgroundImageSrc}
      items={particleItems}
      className={className}
    />
  );
}
