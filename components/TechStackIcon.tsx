/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import {
  aws,
  claude,
  cline,
  copilotgithub,
  css3,
  figma,
  git,
  github,
  graphql,
  html5,
  java,
  jquery,
  js,
  nextjs2,
  nodejs,
  react,
  redux,
  serverless,
  shadcnui,
  typescript,
  vercel,
} from 'tech-stack-icons/icons.json';

type Variant = 'light' | 'dark' | 'grayscale';

interface IconEntry {
  svg: Record<Variant, string>;
}

const ICONS: Record<string, IconEntry> = {
  javascript: js,
  java,
  html5,
  css3,
  reactjs: react,
  react,
  redux,
  'next.js': nextjs2,
  nextjs: nextjs2,
  shadcn: shadcnui,
  typescript,
  graphql,
  'node.js': nodejs,
  nodejs,
  aws,
  'aws lambda': aws,
  dynamodb: aws,
  'amazon s3': aws,
  'serverless architecture': serverless,
  vercel,
  'claude code': claude,
  claude,
  'github copilot': copilotgithub,
  cline,
  git,
  'ci/cd': github,
  github,
  figma,
  jquery,
};

const DATA_URI_CACHE = new Map<string, string>();

const getIconDataUri = (label: string, variant: Variant): string | null => {
  const key = label.trim().toLowerCase();
  const cacheKey = `${key}:${variant}`;
  const cached = DATA_URI_CACHE.get(cacheKey);
  if (cached) return cached;

  const entry = ICONS[key];
  const rawSvg = entry?.svg?.[variant];
  if (!rawSvg) return null;

  const dataUri = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(rawSvg)}`;
  DATA_URI_CACHE.set(cacheKey, dataUri);
  return dataUri;
};

export interface TechStackIconProps {
  label: string;
  variant?: Variant;
  className?: string;
}

export const TechStackIcon = ({
  label,
  variant = 'grayscale',
  className = 'w-4 h-4 shrink-0',
}: TechStackIconProps) => {
  const src = getIconDataUri(label, variant);
  if (!src) return null;

  return (
    <img
      src={src}
      alt=""
      aria-hidden="true"
      decoding="async"
      className={`inline-block object-contain select-none ${className}`}
    />
  );
};

export default TechStackIcon;
