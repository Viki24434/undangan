function gardenPreset(family) {
  const left = {
    asset: `${family}-atas-kiri`,
    position: { top: '-2%', left: '-7%' },
    width: '40%',
  };
  const right = {
    asset: `${family}-atas-kanan`,
    position: { top: '-2%', right: '-7%' },
    width: '40%',
  };
  const divider = [{ asset: `${family}-divider`, animation: false }];

  return {
    background: {
      main: `${family}-daun-kiri`,
      edge: `${family}-kubah`,
      motifs: [
        `${family}-daun-kiri`,
        `${family}-kubah`,
        `${family}-bawah-kanan`,
        `${family}-daun-kanan`,
      ],
    },
    cover: [left, right],
    hero: [],
    couple: {
      groom: [
        {
          asset: `${family}-daun-kiri`,
          position: { left: '-12%' },
          width: '27%',
        },
      ],
      bride: [
        {
          asset: `${family}-daun-kanan`,
          position: { right: '-12%' },
          width: '27%',
        },
      ],
    },
    dividers: {
      story: divider,
      events: divider,
      gallery: divider,
      wishes: divider,
    },
    closing: [
      {
        asset: `${family}-bawah-kiri`,
        position: { bottom: '-2%', left: '-10%' },
        width: '43%',
      },
      {
        asset: `${family}-bawah-kanan`,
        position: { bottom: '-2%', right: '-10%' },
        width: '43%',
      },
    ],
  };
}

export const premiumGardenPresets = {
  'invitation-platinum-bamboo': gardenPreset('bamboo'),
  'invitation-platinum-marigold': gardenPreset('marigold'),
  'invitation-platinum-moonlit': gardenPreset('moonlit'),
  'invitation-platinum-azure': gardenPreset('azure'),
  'invitation-platinum-vineyard': gardenPreset('vineyard'),
  'invitation-platinum-opal': gardenPreset('opal'),
  'invitation-platinum-willow': gardenPreset('willow'),
  'invitation-platinum-coral': gardenPreset('coral'),
  'invitation-platinum-venezia': gardenPreset('venezia'),
  'invitation-platinum-winter': gardenPreset('winter'),
  'invitation-platinum-celeste': gardenPreset('celeste'),
  'invitation-platinum-ruby': gardenPreset('ruby'),
  'invitation-platinum-oasis': gardenPreset('oasis'),
  'invitation-platinum-sakura': gardenPreset('sakura'),
  'invitation-platinum-emerald': gardenPreset('emerald'),
};
