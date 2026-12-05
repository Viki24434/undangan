import { gardenCollectionAssets } from './gardenCollectionAssets';
import { premiumGardenAssets } from './premiumGardenAssets';
import { palaceCollectionAssets } from './palaceCollectionAssets';
import { regionalPlatinumAssets } from './regionalPlatinumAssets';
import { luxePlatinumAssets } from './luxePlatinumAssets';
import { atelierPlatinumAssets } from './atelierPlatinumAssets';
import { estatePlatinumAssets } from './estatePlatinumAssets';
import { luminousPlatinumAssets } from './luminousPlatinumAssets';
import { serenePlatinumAssets } from './serenePlatinumAssets';
import { champagneAssets } from './champagneAssets';
import { auroraAssets } from './auroraAssets';
import { sundaPlatinumAssets } from './sundaPlatinumAssets';
import { jawaPlatinumAssets } from './jawaPlatinumAssets';
import { minangkabauPlatinumAssets } from './minangkabauPlatinumAssets';
import { palembangPlatinumAssets } from './palembangPlatinumAssets';
import { nusantaraPlatinumAssets } from './nusantaraPlatinumAssets';

const png = (exportName, filename) =>
  `/assets/png/${exportName}/${encodeURIComponent(filename)}`;

const floralSet = (exportName) => ({
  corner: png(exportName, 'sudut_kiri.png'),
  top: png(exportName, 'atas.png'),
  bottom: png(exportName, 'bawah.png'),
  side: png(exportName, 'samping.png'),
  bouquet: png(exportName, 'bucket.png'),
  flower1: png(exportName, 'bunga1.png'),
  flower2: png(exportName, 'bunga2.png'),
  flower3: png(exportName, 'bunga3.png'),
  leaf1: png(exportName, 'daun1.png'),
  leaf2: png(exportName, 'daun2.png'),
  leaf3: png(exportName, 'daun3.png'),
});

const asset = (src, role) => ({ src, role });

const blush = floralSet('bunga_mawar_peony_pastel');
const rose = floralSet('bunga_mawar');
const peony = floralSet('bunga_peony');
const sunflower = floralSet('bunga_matahari');
const sundaExport = 'adat_sunda';
const sunda = {
  corner: png(sundaExport, 'atas_kiri.png'),
  top: png(sundaExport, 'atas.png'),
  bottom: png(sundaExport, 'bawah.png'),
  side: png(sundaExport, 'samping.png'),
  bouquet: png(sundaExport, 'bucket.png'),
  angklung: png(sundaExport, 'angklung.png'),
  bendo: png(sundaExport, 'bendo.png'),
  kujang: png(sundaExport, 'kujang.png'),
  crown: png(sundaExport, 'mahkota.png'),
  umbrella: png(sundaExport, 'payung.png'),
  siger: png(sundaExport, 'siger.png'),
};
const jawaExport = 'adat_jawa';
const jawa = {
  corner: png(jawaExport, 'atas_kiri.png'),
  top: png(jawaExport, 'atas.png'),
  bottom: png(jawaExport, 'bawah.png'),
  bouquet: png(jawaExport, 'bucket.png'),
  blangkon: png(jawaExport, 'blangkon.png'),
  batik: png(jawaExport, 'kain_batik.png'),
  mayang: png(jawaExport, 'kembar_mayang.png'),
  keris: png(jawaExport, 'keris.png'),
  crown: png(jawaExport, 'mahkota.png'),
  ronce: png(jawaExport, 'ronce.png'),
  tuwuhan: png(jawaExport, 'tuwuhan.png'),
};

export const ornamentAssets = {
  ...atelierPlatinumAssets,
  ...estatePlatinumAssets,
  ...luminousPlatinumAssets,
  ...serenePlatinumAssets,
  ...luxePlatinumAssets,
  ...regionalPlatinumAssets,
  ...palaceCollectionAssets,
  ...premiumGardenAssets,
  ...gardenCollectionAssets,
  ...champagneAssets,
  ...auroraAssets,
  ...sundaPlatinumAssets,
  ...jawaPlatinumAssets,
  ...minangkabauPlatinumAssets,
  ...palembangPlatinumAssets,
  ...nusantaraPlatinumAssets,
  'celestial-corner': asset(
    png('celestial_moon_and_star', 'sudut_kiri.png'),
    'corner',
  ),
  'celestial-top-garland': asset(
    png('celestial_moon_and_star', 'atas.png'),
    'garland',
  ),
  'celestial-bottom-garland': asset(
    png('celestial_moon_and_star', 'bawah.png'),
    'garland',
  ),
  'celestial-side-garland': asset(
    png('celestial_moon_and_star', 'samping.png'),
    'side',
  ),
  'celestial-rings': asset(
    png('celestial_moon_and_star', 'cincin.png'),
    'arrangement',
  ),
  'celestial-constellation': asset(
    png('celestial_moon_and_star', 'hiasan1.png'),
    'arrangement',
  ),
  'celestial-accent': asset(
    png('celestial_moon_and_star', 'hiasan2.png'),
    'arrangement',
  ),
  'celestial-flower': asset(
    png('celestial_moon_and_star', 'hiasan3.png'),
    'arrangement',
  ),
  'celestial-candles': asset(
    png('celestial_moon_and_star', 'lilin.png'),
    'arrangement',
  ),
  'celestial-crown': asset(
    png('celestial_moon_and_star', 'mahkota.png'),
    'arrangement',
  ),
  'celestial-moon': asset(
    png('celestial_moon_and_star', 'platat_moon_and_start.png'),
    'arrangement',
  ),
  'islamic-corner': asset(
    png('islamic_elegant_wedding', 'sudut_kiri.png'),
    'corner',
  ),
  'islamic-top-garland': asset(
    png('islamic_elegant_wedding', 'atas.png'),
    'garland',
  ),
  'islamic-bottom-garland': asset(
    png('islamic_elegant_wedding', 'bawah.png'),
    'garland',
  ),
  'islamic-side-garland': asset(
    png('islamic_elegant_wedding', 'samping.png'),
    'side',
  ),
  'islamic-rings': asset(
    png('islamic_elegant_wedding', 'cincin.png'),
    'arrangement',
  ),
  'islamic-flower': asset(
    png('islamic_elegant_wedding', 'hiasan_bunga.png'),
    'flower',
  ),
  'islamic-lantern': asset(
    png('islamic_elegant_wedding', 'lampion.png'),
    'arrangement',
  ),
  'islamic-ribbon': asset(
    png('islamic_elegant_wedding', 'pita.png'),
    'arrangement',
  ),
  'islamic-tugu': asset(
    png('islamic_elegant_wedding', 'tugu.png'),
    'arrangement',
  ),
  'islamic-arrangement': asset(
    png('islamic_elegant_wedding', 'utama.png'),
    'arrangement',
  ),
  'rustic-boho-corner': asset(
    png('rustic_boho_wedding', 'sudut_kiri.png'),
    'corner',
  ),
  'rustic-boho-top-garland': asset(
    png('rustic_boho_wedding', 'atas.png'),
    'garland',
  ),
  'rustic-boho-bottom-garland': asset(
    png('rustic_boho_wedding', 'bawah.png'),
    'garland',
  ),
  'rustic-boho-side-garland': asset(
    png('rustic_boho_wedding', 'samping.png'),
    'side',
  ),
  'rustic-boho-bouquet': asset(
    png('rustic_boho_wedding', 'bunga_dan_pot.png'),
    'bouquet',
  ),
  'rustic-boho-leaf': asset(png('rustic_boho_wedding', 'daun.png'), 'branch'),
  'rustic-boho-lantern': asset(
    png('rustic_boho_wedding', 'hiasan1.png'),
    'arrangement',
  ),
  'rustic-boho-accent': asset(
    png('rustic_boho_wedding', 'hiasan2.png'),
    'arrangement',
  ),
  'rustic-boho-detail': asset(
    png('rustic_boho_wedding', 'hiasan3.png'),
    'arrangement',
  ),
  'rustic-boho-arrangement': asset(
    png('rustic_boho_wedding', 'hiasan_utama.png'),
    'arrangement',
  ),
  'rustic-boho-ribbon': asset(
    png('rustic_boho_wedding', 'pita.png'),
    'arrangement',
  ),
  'royal-gold-corner': asset(
    png('royal_gold_luxury', 'sudut_kiri.png'),
    'corner',
  ),
  'royal-gold-top-garland': asset(
    png('royal_gold_luxury', 'atas.png'),
    'garland',
  ),
  'royal-gold-bottom-garland': asset(
    png('royal_gold_luxury', 'bawah.png'),
    'garland',
  ),
  'royal-gold-side-garland': asset(
    png('royal_gold_luxury', 'samping.png'),
    'side',
  ),
  'royal-gold-bouquet': asset(
    png('royal_gold_luxury', 'bucket.png'),
    'bouquet',
  ),
  'royal-gold-mirror': asset(
    png('royal_gold_luxury', 'cermin.png'),
    'arrangement',
  ),
  'royal-gold-accent': asset(
    png('royal_gold_luxury', 'hiasan.png'),
    'arrangement',
  ),
  'royal-gold-pearls': asset(
    png('royal_gold_luxury', 'hiasan_mutiara.png'),
    'arrangement',
  ),
  'royal-gold-candles': asset(
    png('royal_gold_luxury', 'lilin.png'),
    'arrangement',
  ),
  'royal-gold-crown': asset(
    png('royal_gold_luxury', 'mahkota.png'),
    'arrangement',
  ),
  'royal-gold-ribbon': asset(
    png('royal_gold_luxury', 'pita.png'),
    'arrangement',
  ),
  'cute-boy-corner': asset(
    png('birthday_cute_boy', 'sudut_kiri.png'),
    'corner',
  ),
  'cute-boy-top-garland': asset(
    png('birthday_cute_boy', 'atas.png'),
    'garland',
  ),
  'cute-boy-bottom-garland': asset(
    png('birthday_cute_boy', 'bawah.png'),
    'garland',
  ),
  'cute-boy-side-garland': asset(
    png('birthday_cute_boy', 'samping.png'),
    'side',
  ),
  'cute-boy-bouquet': asset(png('birthday_cute_boy', 'balon.png'), 'bouquet'),
  'cute-boy-cake': asset(png('birthday_cute_boy', 'kur.png'), 'arrangement'),
  'cute-boy-gift': asset(png('birthday_cute_boy', 'kado.png'), 'arrangement'),
  'cute-boy-ribbon': asset(png('birthday_cute_boy', 'pita.png'), 'arrangement'),
  'cute-boy-party-hat': asset(
    png('birthday_cute_boy', 'topi_ketucut.png'),
    'arrangement',
  ),
  'cute-boy-gift-stack': asset(
    png('birthday_cute_boy', 'tumpukan_kado.png'),
    'arrangement',
  ),
  'cute-boy-accent': asset(
    png('birthday_cute_boy', 'hiasan.png'),
    'arrangement',
  ),
  'cute-girl-corner': asset(
    png('birthday_cute_girl', 'sudut_kiri.png'),
    'corner',
  ),
  'cute-girl-top-garland': asset(
    png('birthday_cute_girl', 'atas.png'),
    'garland',
  ),
  'cute-girl-bottom-garland': asset(
    png('birthday_cute_girl', 'bawah.png'),
    'garland',
  ),
  'cute-girl-side-garland': asset(
    png('birthday_cute_girl', 'samping.png'),
    'side',
  ),
  'cute-girl-bouquet': asset(png('birthday_cute_girl', 'balon.png'), 'bouquet'),
  'cute-girl-cake': asset(png('birthday_cute_girl', 'kue.png'), 'arrangement'),
  'cute-girl-gift': asset(png('birthday_cute_girl', 'kado.png'), 'arrangement'),
  'cute-girl-ribbon': asset(
    png('birthday_cute_girl', 'pita.png'),
    'arrangement',
  ),
  'cute-girl-party-hat': asset(
    png('birthday_cute_girl', 'topi_kerucut.png'),
    'arrangement',
  ),
  'cute-girl-gift-stack': asset(
    png('birthday_cute_girl', 'tumpukan_kado.png'),
    'arrangement',
  ),
  'cute-girl-accent': asset(
    png('birthday_cute_girl', 'hiasan.png'),
    'arrangement',
  ),
  'party-rose-gold-corner': asset(
    png('birthday_rose_gold_elegant', 'sudut_kiri.png'),
    'corner',
  ),
  'party-rose-gold-top-garland': asset(
    png('birthday_rose_gold_elegant', 'atas.png'),
    'garland',
  ),
  'party-rose-gold-bottom-garland': asset(
    png('birthday_rose_gold_elegant', 'bawah.png'),
    'garland',
  ),
  'party-rose-gold-side-garland': asset(
    png('birthday_rose_gold_elegant', 'samping.png'),
    'side',
  ),
  'party-rose-gold-bouquet': asset(
    png('birthday_rose_gold_elegant', 'balon.png'),
    'bouquet',
  ),
  'party-rose-gold-cake': asset(
    png('birthday_rose_gold_elegant', 'kur.png'),
    'arrangement',
  ),
  'party-rose-gold-gift': asset(
    png('birthday_rose_gold_elegant', 'kado.png'),
    'arrangement',
  ),
  'party-rose-gold-ribbon': asset(
    png('birthday_rose_gold_elegant', 'pita.png'),
    'arrangement',
  ),
  'party-rose-gold-party-hat': asset(
    png('birthday_rose_gold_elegant', 'topi_kerucut.png'),
    'arrangement',
  ),
  'party-rose-gold-gift-stack': asset(
    png('birthday_rose_gold_elegant', 'tumpukan_kado.png'),
    'arrangement',
  ),

  'party-gold-corner': asset(
    png('birthday_black_gold_luxury', 'sudut_kiri.png'),
    'corner',
  ),
  'party-gold-top-garland': asset(
    png('birthday_black_gold_luxury', 'atas.png'),
    'garland',
  ),
  'party-gold-bottom-garland': asset(
    png('birthday_black_gold_luxury', 'bawah.png'),
    'garland',
  ),
  'party-gold-side-garland': asset(
    png('birthday_black_gold_luxury', 'samping.png'),
    'side',
  ),
  'party-gold-bouquet': asset(
    png('birthday_black_gold_luxury', 'bucket.png'),
    'bouquet',
  ),
  'party-gold-cake': asset(
    png('birthday_black_gold_luxury', 'bolu.png'),
    'arrangement',
  ),
  'party-gold-gift': asset(
    png('birthday_black_gold_luxury', 'kado.png'),
    'arrangement',
  ),
  'party-gold-ribbon': asset(
    png('birthday_black_gold_luxury', 'pita.png'),
    'arrangement',
  ),
  'party-gold-party-hat': asset(
    png('birthday_black_gold_luxury', 'topi_kerucut.png'),
    'arrangement',
  ),
  'party-gold-gift-stack': asset(
    png('birthday_black_gold_luxury', 'tumpukan_kado.png'),
    'arrangement',
  ),
  'party-gold-accent': asset(
    png('birthday_black_gold_luxury', 'hiasan.png'),
    'arrangement',
  ),
  'cream-pink-corner': asset(
    png('birthday_cream_pink', 'kiri_atas.png'),
    'corner',
  ),
  'cream-pink-top-garland': asset(
    png('birthday_cream_pink', 'atas.png'),
    'garland',
  ),
  'cream-pink-bottom-garland': asset(
    png('birthday_cream_pink', 'bawah.png'),
    'garland',
  ),
  'cream-pink-side-garland': asset(
    png('birthday_cream_pink', 'samping.png'),
    'side',
  ),
  'cream-pink-bouquet': asset(
    png('birthday_cream_pink', 'bucket.png'),
    'bouquet',
  ),
  'cream-pink-cake': asset(
    png('birthday_cream_pink', 'bolu.png'),
    'arrangement',
  ),
  'cream-pink-gift': asset(
    png('birthday_cream_pink', 'kado.png'),
    'arrangement',
  ),
  'cream-pink-ribbon': asset(
    png('birthday_cream_pink', 'pita.png'),
    'arrangement',
  ),
  'cream-pink-party-hat': asset(
    png('birthday_cream_pink', 'topi_kerucut.png'),
    'arrangement',
  ),
  'cream-pink-gift-stack': asset(
    png('birthday_cream_pink', 'tumpukan_kado.png'),
    'arrangement',
  ),
  'papua-corner': asset(png('adat_papua', 'sudut_kiri.png'), 'corner'),
  'papua-top-garland': asset(png('adat_papua', 'atas.png'), 'garland'),
  'papua-bottom-garland': asset(png('adat_papua', 'bawah.png'), 'garland'),
  'papua-side-garland': asset(png('adat_papua', 'samping.png'), 'side'),
  'papua-kapak': asset(png('adat_papua', 'kapak_batu.png'), 'arrangement'),
  'papua-lukisan': asset(
    png('adat_papua', 'lukisan_kulit_kayu_asei.png'),
    'arrangement',
  ),
  'papua-manik': asset(png('adat_papua', 'manik_manik.png'), 'arrangement'),
  'papua-noken': asset(png('adat_papua', 'noken.png'), 'arrangement'),
  'papua-pelaminan': asset(png('adat_papua', 'pelaminan.png'), 'arrangement'),
  'papua-tifa': asset(png('adat_papua', 'tifa.png'), 'arrangement'),
  'papua-wadah': asset(png('adat_papua', 'wadah_kayu.png'), 'arrangement'),
  'aceh-corner': asset(png('adat_aceh', 'adasd.png'), 'corner'),
  'aceh-top-garland': asset(png('adat_aceh', 'atas.png'), 'garland'),
  'aceh-bottom-garland': asset(png('adat_aceh', 'bawah.png'), 'garland'),
  'aceh-side-garland': asset(png('adat_aceh', 'sampping.png'), 'side'),
  'aceh-kain': asset(png('adat_aceh', 'kain_aceh.png'), 'arrangement'),
  'aceh-kalung': asset(png('adat_aceh', 'kalung_genno.png'), 'arrangement'),
  'aceh-kupiah': asset(png('adat_aceh', 'kupiah.png'), 'arrangement'),
  'aceh-crown': asset(png('adat_aceh', 'mahkota.png'), 'arrangement'),
  'aceh-pelaminan': asset(png('adat_aceh', 'pelaminan.png'), 'arrangement'),
  'aceh-rencong': asset(png('adat_aceh', 'rencong.png'), 'arrangement'),
  'aceh-simplah': asset(png('adat_aceh', 'simplah.png'), 'arrangement'),
  'batak-corner': asset(png('adat_batak', 'sudut_kiri.png'), 'corner'),
  'batak-top-garland': asset(png('adat_batak', 'atas.png'), 'garland'),
  'batak-bottom-garland': asset(png('adat_batak', 'bawah.png'), 'garland'),
  'batak-side-garland': asset(png('adat_batak', 'samping.png'), 'side'),
  'batak-bouquet': asset(png('adat_batak', 'bucket.png'), 'bouquet'),
  'batak-kain': asset(png('adat_batak', 'kain_batak.png'), 'arrangement'),
  'batak-kalung': asset(png('adat_batak', 'kalung.png'), 'arrangement'),
  'batak-pelaminan': asset(png('adat_batak', 'pelaminan.png'), 'arrangement'),
  'batak-pinar': asset(png('adat_batak', 'pinar.png'), 'arrangement'),
  'batak-sortali': asset(png('adat_batak', 'sortali.png'), 'arrangement'),
  'batak-syal': asset(png('adat_batak', 'syal_batak.png'), 'arrangement'),
  'palembang-corner': asset(png('adat_palembang', 'atas_kiri.png'), 'corner'),
  'palembang-top-garland': asset(png('adat_palembang', 'atas.png'), 'garland'),
  'palembang-bottom-garland': asset(
    png('adat_palembang', 'bawah.png'),
    'garland',
  ),
  'palembang-side-garland': asset(png('adat_palembang', 'samping.png'), 'side'),
  'palembang-bouquet': asset(png('adat_palembang', 'bucket.png'), 'bouquet'),
  'palembang-anting': asset(png('adat_palembang', 'anting.png'), 'arrangement'),
  'palembang-kain': asset(
    png('adat_palembang', 'kain_palembang.png'),
    'arrangement',
  ),
  'palembang-kain-detail': asset(
    png('adat_palembang', 'kain_palembang2.png'),
    'arrangement',
  ),
  'palembang-crown': asset(png('adat_palembang', 'mahkota.png'), 'arrangement'),
  'palembang-pending': asset(
    png('adat_palembang', 'pending.png'),
    'arrangement',
  ),
  'palembang-tepak': asset(png('adat_palembang', 'tepak.png'), 'arrangement'),
  'makasar-corner': asset(png('adat_makasar', 'sudut_kiri.png'), 'corner'),
  'makasar-top-garland': asset(png('adat_makasar', 'atas.png'), 'garland'),
  'makasar-bottom-garland': asset(png('adat_makasar', 'bawah.png'), 'garland'),
  'makasar-side-garland': asset(png('adat_makasar', 'samping.png'), 'side'),
  'makasar-baju': asset(png('adat_makasar', 'baju.png'), 'arrangement'),
  'makasar-genno-susun': asset(
    png('adat_makasar', 'genno_susun.png'),
    'arrangement',
  ),
  'makasar-kain': asset(png('adat_makasar', 'kain_makasar.png'), 'arrangement'),
  'makasar-passapu': asset(png('adat_makasar', 'passapu.png'), 'arrangement'),
  'makasar-pelaminan': asset(
    png('adat_makasar', 'pelaminan.png'),
    'arrangement',
  ),
  'makasar-pinang-goyang': asset(
    png('adat_makasar', 'pinang_goyang.png'),
    'arrangement',
  ),
  'makasar-ponto-gessa': asset(
    png('adat_makasar', 'ponto_gessa.png'),
    'arrangement',
  ),
  'bali-corner': asset(png('adat_bali', 'sudut_kiri.png'), 'corner'),
  'bali-top-garland': asset(png('adat_bali', 'atas.png'), 'garland'),
  'bali-bottom-garland': asset(png('adat_bali', 'bawah.png'), 'garland'),
  'bali-side-garland': asset(png('adat_bali', 'samping.png'), 'side'),
  'bali-bokor': asset(png('adat_bali', 'bokor.png'), 'arrangement'),
  'bali-destar': asset(png('adat_bali', 'destar.png'), 'arrangement'),
  'bali-crown': asset(png('adat_bali', 'mahkota.png'), 'arrangement'),
  'bali-subeng': asset(png('adat_bali', 'subeng.png'), 'arrangement'),
  'bali-kain': asset(png('adat_bali', 'kain_bali.png'), 'arrangement'),
  'bali-pelaminan': asset(png('adat_bali', 'pelaminan.png'), 'arrangement'),
  'bali-keris': asset(png('adat_bali', 'keris_bali.png'), 'arrangement'),
  'betawi-corner': asset(png('ada_betawi', 'sudut_kiri.png'), 'corner'),
  'betawi-top-garland': asset(png('ada_betawi', 'atas.png'), 'garland'),
  'betawi-bottom-garland': asset(png('ada_betawi', 'bawah.png'), 'garland'),
  'betawi-side-garland': asset(png('ada_betawi', 'samping.png'), 'side'),
  'betawi-bouquet': asset(png('ada_betawi', 'bucket.png'), 'bouquet'),
  'betawi-safa': asset(png('ada_betawi', 'safa.png'), 'arrangement'),
  'betawi-crown': asset(png('ada_betawi', 'mahkota.png'), 'arrangement'),
  'betawi-cucuk-sanggul': asset(
    png('ada_betawi', 'cucuk_sanggul.png'),
    'arrangement',
  ),
  'betawi-kain': asset(png('ada_betawi', 'kain_betawi.png'), 'arrangement'),
  'betawi-pelaminan': asset(png('ada_betawi', 'pelaminan.png'), 'arrangement'),
  'minang-corner': asset(png('adat_minangkabau', 'sudut_kiri.png'), 'corner'),
  'minang-top-garland': asset(png('adat_minangkabau', 'atas.png'), 'garland'),
  'minang-bottom-garland': asset(
    png('adat_minangkabau', 'bawah.png'),
    'garland',
  ),
  'minang-side-garland': asset(png('adat_minangkabau', 'samping.png'), 'side'),
  'minang-bouquet': asset(png('adat_minangkabau', 'bucket.png'), 'bouquet'),
  'minang-deta': asset(png('adat_minangkabau', 'deta.png'), 'arrangement'),
  'minang-dulang': asset(png('adat_minangkabau', 'dulang.png'), 'arrangement'),
  'minang-songket': asset(
    png('adat_minangkabau', 'kain_songket.png'),
    'arrangement',
  ),
  'minang-crown': asset(png('adat_minangkabau', 'mahkota.png'), 'arrangement'),
  'minang-pelaminan': asset(
    png('adat_minangkabau', 'pelaminan.png'),
    'arrangement',
  ),
  'minang-rumah-gadang': asset(
    png('adat_minangkabau', 'rumah_gadang.png'),
    'arrangement',
  ),
  'blush-corner': asset(blush.corner, 'corner'),
  'blush-top-garland': asset(blush.top, 'garland'),
  'blush-bottom-garland': asset(blush.bottom, 'garland'),
  'blush-side-garland': asset(blush.side, 'side'),
  'blush-bouquet': asset(blush.bouquet, 'bouquet'),
  'blush-flower-single': asset(blush.flower1, 'flower'),
  'blush-peony-single': asset(blush.flower2, 'flower'),
  'blush-flower-accent': asset(blush.flower3, 'flower'),
  'blush-leaf-spray': asset(blush.leaf1, 'branch'),
  'blush-leaf-spray-light': asset(blush.leaf2, 'branch'),
  'blush-blossom-spray': asset(blush.leaf3, 'branch'),
  'red-corner': asset(rose.corner, 'corner'),
  'red-top-garland': asset(rose.top, 'garland'),
  'red-bottom-garland': asset(rose.bottom, 'garland'),
  'red-side-garland': asset(rose.side, 'side'),
  'red-bouquet': asset(rose.bouquet, 'bouquet'),
  'red-rose-single': asset(rose.flower1, 'flower'),
  'red-rose-accent': asset(rose.flower2, 'flower'),
  'red-rose-branch': asset(rose.leaf1, 'branch'),
  'red-rose-bloom': asset(rose.flower3, 'flower'),
  'red-leaf-spray-light': asset(rose.leaf2, 'branch'),
  'red-blossom-spray': asset(rose.leaf3, 'branch'),
  'peony-corner': asset(peony.corner, 'corner'),
  'peony-top-garland': asset(peony.top, 'garland'),
  'peony-bottom-garland': asset(peony.bottom, 'garland'),
  'peony-side-garland': asset(peony.side, 'side'),
  'peony-bouquet': asset(peony.bouquet, 'bouquet'),
  'peony-single': asset(peony.flower1, 'flower'),
  'peony-accent': asset(peony.flower2, 'flower'),
  'peony-leaf-spray': asset(peony.leaf1, 'branch'),
  'peony-leaf-spray-light': asset(peony.leaf2, 'branch'),
  'peony-blossom-spray': asset(peony.leaf3, 'branch'),
  'sunflower-corner': asset(sunflower.corner, 'corner'),
  'sunflower-top-garland': asset(sunflower.top, 'garland'),
  'sunflower-bottom-garland': asset(sunflower.bottom, 'garland'),
  'sunflower-side-garland': asset(sunflower.side, 'side'),
  'sunflower-bouquet': asset(sunflower.bouquet, 'bouquet'),
  'sunflower-single': asset(sunflower.flower1, 'flower'),
  'sunflower-bloom': asset(sunflower.flower2, 'flower'),
  'sunflower-accent': asset(sunflower.flower3, 'flower'),
  'sunflower-leaf-spray': asset(sunflower.leaf1, 'branch'),
  'sunflower-leaf-spray-light': asset(sunflower.leaf2, 'branch'),
  'sunflower-leaf-accent': asset(sunflower.leaf3, 'branch'),
  'sunda-corner': asset(sunda.corner, 'corner'),
  'sunda-top-garland': asset(sunda.top, 'garland'),
  'sunda-bottom-garland': asset(sunda.bottom, 'garland'),
  'sunda-side-garland': asset(sunda.side, 'side'),
  'sunda-bouquet': asset(sunda.bouquet, 'bouquet'),
  'sunda-angklung': asset(sunda.angklung, 'arrangement'),
  'sunda-bendo': asset(sunda.bendo, 'arrangement'),
  'sunda-kujang': asset(sunda.kujang, 'arrangement'),
  'sunda-crown': asset(sunda.crown, 'arrangement'),
  'sunda-umbrella': asset(sunda.umbrella, 'arrangement'),
  'sunda-siger': asset(sunda.siger, 'arrangement'),
  'jawa-corner': asset(jawa.corner, 'corner'),
  'jawa-top-garland': asset(jawa.top, 'garland'),
  'jawa-bottom-garland': asset(jawa.bottom, 'garland'),
  'jawa-bouquet': asset(jawa.bouquet, 'bouquet'),
  'jawa-blangkon': asset(jawa.blangkon, 'arrangement'),
  'jawa-batik': asset(jawa.batik, 'arrangement'),
  'jawa-kembar-mayang': asset(jawa.mayang, 'arrangement'),
  'jawa-keris': asset(jawa.keris, 'arrangement'),
  'jawa-crown': asset(jawa.crown, 'arrangement'),
  'jawa-ronce': asset(jawa.ronce, 'arrangement'),
  'jawa-tuwuhan': asset(jawa.tuwuhan, 'arrangement'),
};
