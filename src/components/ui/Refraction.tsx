'use client';

import { useEffect } from 'react';
import { initRefraction } from '@/kit/glass';

/** The lens on [data-refract] elements. Chromium only; everywhere else the CSS blur stays. */
export default function Refraction() {
  useEffect(() => initRefraction(), []);
  return null;
}
