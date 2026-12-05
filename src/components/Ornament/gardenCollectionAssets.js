const collections = [
  ['buttercream-daisy', 'buttercream_daisy'],
  ['crimson-peony', 'crimson_peony'],
  ['sage-camellia', 'sage_camellia'],
  ['sunset-poppy', 'sunset_poppy'],
  ['teal-lotus', 'teal_lotus'],
  ['chocolate-dahlia', 'chocolate_dahlia'],
  ['apricot-anemone', 'apricot_anemone'],
  ['indigo-batik', 'indigo_batik'],
  ['protea-desert', 'protea_desert'],
  ['amalfi-citrus', 'amalfi_citrus'],
  ['amethyst-orchid', 'amethyst_orchid'],
  ['scarlet-camellia', 'scarlet_camellia'],
  ['ramadan-iftar', 'ramadan_iftar'],
  ['halal-bihalal', 'halal_bihalal'],
  ['reunion-journal', 'reunion_journal'],
  ['retirement-tribute', 'retirement_tribute'],
  ['corporate-gala', 'corporate_gala'],
  ['dino-explorer', 'dino_explorer_birthday'],
  ['space-adventure', 'space_adventure_birthday'],
  ['princess-castle', 'princess_castle_birthday'],
  ['golden-memories', 'anniversary_golden_memories'],
  ['graduation-academy', 'graduation_academy'],
  ['grand-opening-atelier', 'grand_opening_atelier'],
  ['home-sweet-home', 'home_sweet_home'],
  ['engagement-bloom', 'engagement_bloom'],
  ['crescent-khitan', 'crescent_garden_khitan'],
  ['candy-birthday', 'candy_carnival_birthday'],
  ['crimson-imlek', 'crimson_lantern_imlek'],
  ['cloud-aqiqah', 'cloud_bear_aqiqah'],
  ['olive-garden', 'olive_garden_wedding'],
  ['blue-porcelain', 'blue_porcelain_wedding'],
  ['autumn-dahlia', 'autumn_dahlia_wedding'],
  ['magnolia-noir', 'magnolia_noir_wedding'],
  ['tropical-hibiscus', 'tropical_hibiscus_wedding'],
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
