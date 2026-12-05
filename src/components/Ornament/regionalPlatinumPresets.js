function regionalPreset(family, divider, detail) {
  const corner = (side, bottom = false) => ({
    asset: `${family}-${bottom ? 'bawah' : 'atas'}-${side}`,
    position: {
      [bottom ? 'bottom' : 'top']: '-2%',
      [side === 'kiri' ? 'left' : 'right']: '-7%',
    },
    width: '36%',
    animation: false,
    rotate: bottom ? 180 : 0,
  });
  const separator = [{ asset: `${family}-${divider}`, animation: false }];

  return {
    paperTexture: 'champagne-teksur-kertas',
    waxSeal: 'champagne-segel-lilin',
    background: {
      main: `${family}-kain`,
      edge: `${family}-${detail}`,
      motifs: [
        `${family}-kain`,
        `${family}-${detail}`,
        `${family}-daun-kiri`,
        `${family}-mahkota`,
      ],
    },
    cover: [
      corner('kiri'),
      corner('kanan'),
      corner('kiri', true),
      corner('kanan', true),
    ],
    hero: [],
    couple: {
      groom: [
        {
          asset: `${family}-daun-kiri`,
          position: { left: '-13%' },
          width: '28%',
        },
      ],
      bride: [
        {
          asset: `${family}-daun-kanan`,
          position: { right: '-13%' },
          width: '28%',
        },
      ],
    },
    dividers: {
      story: separator,
      events: [{ asset: `${family}-kain`, animation: false }],
      gallery: [{ asset: `${family}-${detail}`, animation: false }],
      wishes: separator,
    },
    closing: [
      {
        asset: `${family}-bottom-garland`,
        position: { bottom: '0', left: '12%' },
        width: '76%',
        animation: false,
      },
    ],
  };
}

export const regionalPlatinumPresets = {
  'invitation-platinum-bali': regionalPreset(
    'platinum-bali',
    'bokor',
    'subeng',
  ),
  'invitation-platinum-betawi': regionalPreset(
    'platinum-betawi',
    'safa',
    'cucuk',
  ),
  'invitation-platinum-batak': regionalPreset(
    'platinum-batak',
    'kalung',
    'pinar',
  ),
};
