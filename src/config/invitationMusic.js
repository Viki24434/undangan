const classical = [
  ['canon-in-d', 'Canon in D Major', 'USUAN1100301'],
  ['canon-two-harps', 'Canon in D for Two Harps', 'USUAN2000015'],
  ['bridal-chorus', 'Wagner Bridal Chorus - piano', 'USUAN1100022'],
  ['gymnopedie-no-1', 'Gymnopedie No. 1', 'USUAN1100787'],
  ['valse-gymnopedie', 'Valse Gymnopedie', 'USUAN2100012'],
];

const romantic = [
  ['there-is-romance', 'There is Romance', 'USUAN1100044'],
  ['reawakening', 'Reawakening', 'USUAN1400017'],
  ['simple-duet', 'Simple Duet', 'USUAN1100074'],
  ['midsummer-sky', 'Midsummer Sky', 'USUAN1100158'],
  ['touching-moments', 'Touching Moments Four - Melody', 'USUAN1100040'],
  ['morning', 'Morning', 'USUAN2300003'],
  ['evening', 'Evening', 'USUAN2300002'],
];

const original = [
  { src: '/audio/romance.wav', title: 'Romance' },
  { src: '/audio/celebration.wav', title: 'Celebration' },
  { src: '/audio/starlight.wav', title: 'Starlight' },
];

function licensedTracks(tracks) {
  return tracks.map(([file, title, isrc]) => ({
    src: `/audio/${file}.mp3`,
    title,
    artist: 'Kevin MacLeod',
    source: `https://incompetech.com/music/royalty-free/index.html?isrc=${isrc}`,
    license: 'https://creativecommons.org/licenses/by/4.0/',
  }));
}

export const invitationMusicGroups = [
  { name: 'Klasik pernikahan', tracks: licensedTracks(classical) },
  { name: 'Instrumental romantis', tracks: licensedTracks(romantic) },
  { name: 'Koleksi Ciptala', tracks: original },
];

const library = invitationMusicGroups.flatMap(({ tracks }) => tracks);

export function libraryTrack(src) {
  return library.find((track) => track.src === src);
}

export function defaultInvitationTrack(
  data,
  theme = data?.presentation?.style || '',
) {
  const kind = data?.presentation?.kind;
  if (kind === 'wedding' || (!kind && data?.groom && data?.bride)) {
    return libraryTrack('/audio/canon-in-d.mp3');
  }
  if (/birthday/.test(theme)) return libraryTrack('/audio/celebration.wav');
  if (/celestial|moon|aurora/.test(theme)) {
    return libraryTrack('/audio/starlight.wav');
  }
  return libraryTrack('/audio/romance.wav');
}
