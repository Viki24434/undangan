function festivePreset(family) {
  const corners = [
    {
      asset: `${family}-corner-left`,
      position: { top: '-1%', left: '-5%' },
      width: '35%',
      transformOrigin: '0 0',
    },
    {
      asset: `${family}-corner-right`,
      position: { top: '-1%', right: '-5%' },
      width: '35%',
      transformOrigin: '100% 0',
    },
  ];
  const accent = {
    asset: `${family}-accent`,
    position: { bottom: '1%', left: '5%' },
    width: '26%',
    animation: false,
  };
  const garland = {
    asset: `${family}-bottom-garland`,
    position: { bottom: '1%', left: '40%' },
    width: '54%',
    animation: false,
  };
  const divider = [{ asset: `${family}-divider`, animation: false }];

  return {
    background: {
      main: `${family}-side`,
      edge: `${family}-accent`,
    },
    cover: [...corners, accent, garland],
    hero: [
      ...corners,
      {
        ...garland,
        position: { bottom: '1%', left: '12%' },
        width: '76%',
      },
    ],
    dividers: {
      events: divider,
      gallery: divider,
      wishes: divider,
    },
    closing: [accent, garland],
  };
}

export const festiveCollectionPresets = {
  'invitation-ramadan-iftar': festivePreset('ramadan-iftar'),
  'invitation-halal-bihalal': festivePreset('halal-bihalal'),
  'invitation-reunion-journal': festivePreset('reunion-journal'),
  'invitation-retirement-tribute': festivePreset('retirement-tribute'),
  'invitation-corporate-gala': festivePreset('corporate-gala'),
  'invitation-dino-explorer': festivePreset('dino-explorer'),
  'invitation-space-adventure': festivePreset('space-adventure'),
  'invitation-princess-castle': festivePreset('princess-castle'),
  'invitation-golden-memories': festivePreset('golden-memories'),
  'invitation-graduation-academy': festivePreset('graduation-academy'),
  'invitation-grand-opening-atelier': festivePreset('grand-opening-atelier'),
  'invitation-home-sweet-home': festivePreset('home-sweet-home'),
  'invitation-crescent-khitan': festivePreset('crescent-khitan'),
  'invitation-candy-birthday': festivePreset('candy-birthday'),
  'invitation-crimson-imlek': festivePreset('crimson-imlek'),
  'invitation-cloud-aqiqah': festivePreset('cloud-aqiqah'),
};
