// Line icons from the v2 design (24x24, stroke 2). Only used where the design has them:
// the Range columns and the Framework architecture boxes (see design-handoff/HANDOFF.md).

export const rangeIcons = {
  startup: 'M5 15c-1.5 1.5-2 5-2 5s3.5-.5 5-2M9 12a13 13 0 0 1 11-9 13 13 0 0 1-9 11zM9 12l3 3M9 12H5l2-4h4M12 15v4l4-2v-4M13.5 9a1.5 1.5 0 1 0 3.0 0a1.5 1.5 0 1 0 -3.0 0',
  scaleup: 'M3 17l6-6 4 4 8-8M15 7h6v6',
  enterprise: 'M4 3h16v18h-16zM9 7h1M14 7h1M9 11h1M14 11h1M9 15h1M14 15h1M10 21v-3h4v3',
} as const;

/** In order: specs, fixtures, pages + API, runner, CI. */
export const layerIcons = [
  'M8 8l-5 4 5 4M16 8l5 4-5 4M14 4l-4 16',
  'M12 3l9 5-9 5-9-5zM3 13l9 5 9-5',
  'M8.5 12a3.5 3.5 0 1 0 7.0 0a3.5 3.5 0 1 0 -7.0 0M3 12h5.5M15.5 12H21M12 3v5.5M12 15.5V21',
  'M13 2L4 14h7l-1 8 9-12h-7z',
  'M12 3l8 3v5c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6zM8.5 12l2.5 2.5 4.5-5',
] as const;
