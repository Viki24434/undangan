const collections = [
  ['olive-garden', 'olive_garden_wedding'],
  ['blue-porcelain', 'blue_porcelain_wedding'],
  [
    'little-safari',
    'little_safari_birthday',
    { side: 'jerapah.png', accent: 'gajah_balon.png' },
  ],
];

const parts = [
  ['corner-left', 'atas_kiri.png', 'corner'],
  ['corner-right', 'atas_kanan.png', 'corner'],
  ['bottom-garland', 'bawah.png', 'garland'],
  ['side', 'samping.png', 'branch'],
  ['divider', 'divider.png', 'arrangement'],
  ['accent', 'hiasan.png', 'arrangement'],
];

export const gardenCollectionAssets = Object.fromEntries(
  collections.flatMap(([name, directory, filenames = {}]) =>
    parts.map(([key, filename, role]) => [
      `${name}-${key}`,
      { src: `/assets/png/${directory}/${filenames[key] || filename}`, role },
    ]),
  ),
);
