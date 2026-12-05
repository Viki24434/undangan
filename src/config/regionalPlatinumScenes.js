function regionalScene(family, sky) {
  return {
    family,
    sky,
    layers: [
      ['langit', 'background'],
      ['bukit', 'bukit', 'bottom'],
      ['pohon-kiri', 'pohon-kiri'],
      ['pohon-kanan', 'pohon-kanan'],
      ['lantai', 'lantai', 'bottom'],
      ['kubah', 'bangunan', 'bottom'],
      ['daun-kiri', 'daun-kiri'],
      ['daun-kanan', 'daun-kanan'],
      ['atas-kiri', 'atas-kiri'],
      ['atas-kanan', 'atas-kanan'],
      ['bawah-kiri', 'bawah-kiri'],
      ['bawah-kanan', 'bawah-kanan'],
      ['pagar', 'pelaminan', 'bottom'],
    ],
    chapterAssets: {
      'leaf-left': `${family}-daun-kiri`,
      'leaf-right': `${family}-daun-kanan`,
      'branch-left': `${family}-daun-kiri`,
      'flower-left': `${family}-samping`,
      'flower-right': `${family}-samping`,
    },
  };
}

export const regionalPlatinumScenes = {
  'invitation-platinum-bali': regionalScene('platinum-bali', 'day'),
  'invitation-platinum-betawi': regionalScene('platinum-betawi', 'day'),
  'invitation-platinum-batak': regionalScene('platinum-batak', 'night'),
};
