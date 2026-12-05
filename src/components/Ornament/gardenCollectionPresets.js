function botanicalPreset(name) {
  const corners = [
    {
      asset: `${name}-corner-left`,
      position: { top: '-1%', left: '-6%' },
      width: '39%',
      animation: 'animate-branch-flutter',
      transformOrigin: '0 0',
    },
    {
      asset: `${name}-corner-right`,
      position: { top: '-1%', right: '-6%' },
      width: '39%',
      animation: 'animate-branch-flutter',
      transformOrigin: '100% 0',
    },
  ];
  const bottom = {
    asset: `${name}-bottom-garland`,
    position: { bottom: '-2%', left: '12%' },
    width: '76%',
    animation: false,
  };
  const divider = [{ asset: `${name}-divider`, animation: false }];
  return {
    background: { main: `${name}-side`, edge: `${name}-accent` },
    cover: [...corners, bottom],
    hero: [...corners, bottom],
    couple: {
      groom: [
        { asset: `${name}-side`, position: { left: '-14%' }, width: '28%' },
      ],
      bride: [
        {
          asset: `${name}-side`,
          position: { right: '-14%' },
          width: '28%',
          flipX: true,
        },
      ],
    },
    dividers: {
      story: divider,
      events: divider,
      gallery: divider,
      wishes: divider,
    },
    closing: [bottom],
  };
}

const safari = botanicalPreset('little-safari');
const animals = [
  {
    asset: 'little-safari-side',
    position: { bottom: '0', left: '-1%' },
    width: '25%',
    animation: false,
  },
  {
    asset: 'little-safari-accent',
    position: { bottom: '0', right: '-1%' },
    width: '29%',
    animation: false,
  },
];
safari.cover = [...safari.cover.slice(0, 2), ...animals];
safari.hero = [...safari.hero.slice(0, 2), ...animals];
safari.closing = animals;
safari.background = {
  main: 'little-safari-corner-left',
  edge: 'little-safari-bottom-garland',
};

export const gardenCollectionPresets = {
  'invitation-ivory-tulip': botanicalPreset('ivory-tulip'),
  'invitation-dusty-blue-delphinium': botanicalPreset('dusty-blue-delphinium'),
  'invitation-copper-zinnia': botanicalPreset('copper-zinnia'),
  'invitation-buttercream-daisy': botanicalPreset('buttercream-daisy'),
  'invitation-crimson-peony': botanicalPreset('crimson-peony'),
  'invitation-sage-camellia': botanicalPreset('sage-camellia'),
  'invitation-sunset-poppy': botanicalPreset('sunset-poppy'),
  'invitation-teal-lotus': botanicalPreset('teal-lotus'),
  'invitation-chocolate-dahlia': botanicalPreset('chocolate-dahlia'),
  'invitation-apricot-anemone': botanicalPreset('apricot-anemone'),
  'invitation-indigo-batik': botanicalPreset('indigo-batik'),
  'invitation-protea-desert': botanicalPreset('protea-desert'),
  'invitation-amalfi-citrus': botanicalPreset('amalfi-citrus'),
  'invitation-amethyst-orchid': botanicalPreset('amethyst-orchid'),
  'invitation-scarlet-camellia': botanicalPreset('scarlet-camellia'),
  'invitation-engagement-bloom': botanicalPreset('engagement-bloom'),
  'invitation-olive-garden': botanicalPreset('olive-garden'),
  'invitation-blue-porcelain': botanicalPreset('blue-porcelain'),
  'invitation-autumn-dahlia': botanicalPreset('autumn-dahlia'),
  'invitation-magnolia-noir': botanicalPreset('magnolia-noir'),
  'invitation-tropical-hibiscus': botanicalPreset('tropical-hibiscus'),
  'invitation-little-safari-birthday': safari,
};
