import React from 'react';
import type { Product } from '../types';
import { ResilientImage } from './ResilientImage';

interface ProductArtworkProps {
  product: Product;
  className?: string;
  priority?: boolean;
}

function BottleVector({
  x,
  y,
  scale,
  color,
  title,
  form,
  size,
  labelLine,
}: {
  x: number;
  y: number;
  scale: number;
  color: string;
  title: string;
  form: Product['form'];
  size: string;
  labelLine?: string;
}) {
  const isJar =
    form === 'tablet' || form === 'capsule' || form === 'softgel' || form === 'resin';
  const formTag =
    {
      drops: 'DROPS',
      tablet: 'TABLETS',
      capsule: 'CAPSULES',
      softgel: 'SOFTGELS',
      syrup: 'SYRUP',
      serum: 'SERUM',
      resin: 'SHUDH RESIN',
    }[form] || 'DROPS';

  const cleanTitle = title
    .replace(/\s*\(.*\)/, '')
    .replace(/\s+(Drops|Tablets?|Capsules|Softgels|Syrup|Serum|Resin)$/i, '')
    .toUpperCase();

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cx="150" cy="530" rx="92" ry="12" fill="rgba(10,77,42,0.14)" />
      {isJar ? (
        <>
          <rect x="68" y="62" width="164" height="58" rx="12" fill="#C9A44C" />
          <rect
            x="68"
            y="62"
            width="164"
            height="12"
            rx="6"
            fill="rgba(255,255,255,0.34)"
          />
          <rect x="78" y="120" width="144" height="10" fill="#e6dfd2" />
          <path
            d="M52 148c0-14 10-22 24-22h148c14 0 24 8 24 22v316c0 32-18 54-50 54h-96c-32 0-50-22-50-54z"
            fill="#FCFBF7"
            stroke="#DFD8CA"
            strokeWidth="2"
          />
          <path
            d="M52 252c60 36 136-38 196 0v148c-60-36-136 38-196 0z"
            fill={color}
          />
          <path
            d="M52 252c60 36 136-38 196 0"
            fill="none"
            stroke="#D4AF37"
            strokeWidth="4"
          />
          <path
            d="M52 400c60 36 136-38 196 0"
            fill="none"
            stroke="#D4AF37"
            strokeWidth="4"
          />
        </>
      ) : (
        <>
          <rect
            x="104"
            y="40"
            width="92"
            height="64"
            rx="14"
            fill="#F9F8F4"
            stroke="#DFD8CA"
            strokeWidth="2"
          />
          <rect x="128" y="54" width="44" height="20" rx="8" fill="#E9E4D8" />
          <path
            d="M112 102h76c30 14 52 40 52 78v298c0 30-20 52-52 52h-76c-32 0-52-22-52-52V180c0-38 22-64 52-78z"
            fill="#FCFBF7"
            stroke="#DFD8CA"
            strokeWidth="2"
          />
          <path
            d="M60 255c60 36 120-38 180 0v148c-60-36-120 38-180 0z"
            fill={color}
          />
          <path
            d="M60 255c60 36 120-38 180 0"
            fill="none"
            stroke="#D4AF37"
            strokeWidth="4"
          />
          <path
            d="M60 403c60 36 120-38 180 0"
            fill="none"
            stroke="#D4AF37"
            strokeWidth="4"
          />
        </>
      )}
      <text
        x="150"
        y="206"
        textAnchor="middle"
        fontFamily="Fraunces, Georgia, serif"
        fontWeight="700"
        fontSize="24"
        fill="#0A4D2A"
      >
        OVNTA
      </text>
      <text
        x="150"
        y="224"
        textAnchor="middle"
        fontFamily="Plus Jakarta Sans, sans-serif"
        fontSize="10"
        letterSpacing="3"
        fill="#6D6654"
      >
        WELLNESSS
      </text>
      <text
        x="150"
        y="326"
        textAnchor="middle"
        fontFamily="Fraunces, Georgia, serif"
        fontWeight="700"
        fontSize={cleanTitle.length > 10 ? 20 : 25}
        fill="#FFFFFF"
      >
        {cleanTitle}
      </text>
      <text
        x="150"
        y="352"
        textAnchor="middle"
        fontFamily="Plus Jakarta Sans, sans-serif"
        fontSize="11"
        letterSpacing="3"
        fill="rgba(255,255,255,0.92)"
      >
        {formTag}
      </text>
      <text
        x="150"
        y="444"
        textAnchor="middle"
        fontFamily="Plus Jakarta Sans, sans-serif"
        fontWeight="700"
        fontSize="10.5"
        fill="#27322A"
      >
        {labelLine || 'AN AYURVEDIC PROPERTY'}
      </text>
      <text
        x="150"
        y="468"
        textAnchor="middle"
        fontFamily="Plus Jakarta Sans, sans-serif"
        fontWeight="800"
        fontSize="15"
        fill="#0A4D2A"
      >
        {size}
      </text>
    </g>
  );
}

export const ProductArtwork: React.FC<ProductArtworkProps> = ({
  product,
  className = '',
  priority = false,
}) => {
  if (product.image) {
    return (
      <ResilientImage
        src={product.image}
        alt={`${product.name} (${product.size}) by OVNTA Wellnesss`}
        className={className}
        width={600}
        height={450}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
      />
    );
  }

  return (
    <svg
      viewBox="0 0 600 480"
      className={className}
      role="img"
      aria-label={`${product.name} (${product.size}) packaging illustration`}
    >
      <defs>
        <linearGradient id={`bg-${product.id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FAF6EC" />
          <stop offset="100%" stopColor="#EDE4D2" />
        </linearGradient>
      </defs>
      <rect width="600" height="480" fill={`url(#bg-${product.id})`} />
      <circle cx="510" cy="70" r="110" fill="rgba(201,164,76,0.12)" />
      <circle cx="90" cy="410" r="120" fill="rgba(10,77,42,0.08)" />

      {product.combo && product.combo > 1 ? (
        Array.from({ length: product.combo }).map((_, i) => {
          const count = product.combo!;
          const scale = count === 2 ? 0.68 : 0.52;
          const x = (600 * (i + 0.5)) / count - 150 * scale;
          const y = 240 - 265 * scale;
          const col = product.comboColors?.[i] || product.color;
          const nm = product.comboNames?.[i] || product.name;
          return (
            <BottleVector
              key={nm + i}
              x={x}
              y={y}
              scale={scale}
              color={col}
              title={nm}
              form={product.form}
              size="30 ml"
            />
          );
        })
      ) : (
        <BottleVector
          x={186}
          y={16}
          scale={0.78}
          color={product.color}
          title={product.name}
          form={product.form}
          size={product.size}
          labelLine={product.labelLine}
        />
      )}
    </svg>
  );
};
