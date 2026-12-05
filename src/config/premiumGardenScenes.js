const gardenLayers = [
  ['langit', 'background'],
  ['bukit', 'bukit', 'bottom'],
  ['pohon-kiri', 'pohon-kiri'],
  ['pohon-kanan', 'pohon-kanan'],
  ['lantai', 'lantai', 'bottom'],
  ['kubah', 'kubah', 'bottom'],
  ['daun-kiri', 'daun-kiri'],
  ['daun-kanan', 'daun-kanan'],
  ['atas-kiri', 'atas-kiri'],
  ['atas-kanan', 'atas-kanan'],
  ['bawah-kiri', 'bawah-kiri'],
  ['bawah-kanan', 'bawah-kanan'],
];

function gardenScene(family, sky) {
  return {
    family,
    sky,
    layers: gardenLayers,
    chapterAssets: {
      'leaf-left': `${family}-daun-kiri`,
      'leaf-right': `${family}-daun-kanan`,
      'branch-left': `${family}-atas-kiri`,
      'flower-left': `${family}-bawah-kiri`,
      'flower-right': `${family}-bawah-kanan`,
    },
  };
}

export const premiumGardenScenes = {
  'invitation-platinum-bamboo': gardenScene('bamboo', 'day'),
  'invitation-platinum-marigold': gardenScene('marigold', 'day'),
  'invitation-platinum-moonlit': gardenScene('moonlit', 'night'),
  'invitation-platinum-azure': gardenScene('azure', 'day'),
  'invitation-platinum-vineyard': gardenScene('vineyard', 'day'),
  'invitation-platinum-opal': gardenScene('opal', 'day'),
  'invitation-platinum-willow': gardenScene('willow', 'night'),
  'invitation-platinum-coral': gardenScene('coral', 'day'),
  'invitation-platinum-venezia': gardenScene('venezia', 'night'),
  'invitation-platinum-winter': gardenScene('winter', 'day'),
  'invitation-platinum-celeste': gardenScene('celeste', 'day'),
  'invitation-platinum-ruby': gardenScene('ruby', 'night'),
  'invitation-platinum-oasis': gardenScene('oasis', 'day'),
  'invitation-platinum-sakura': gardenScene('sakura', 'day'),
  'invitation-platinum-emerald': gardenScene('emerald', 'night'),
};
