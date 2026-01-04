'use client';

import * as React from 'react';

// Format: { THEME_NAME: CSS_SELECTOR }
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const THEMES = { light: '', dark: '.dark' } as const;

export type ChartConfig = {
  [_key: string]: {
    label?: React.ReactNode;
    icon?: React.ComponentType;
  } & (
    | { color?: string; theme?: never }
    | { color?: never; theme: Record<keyof typeof THEMES, string> }
  );
};

