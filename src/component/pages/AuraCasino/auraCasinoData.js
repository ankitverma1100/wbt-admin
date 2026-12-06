/**
 * Aura (Indian) casino catalogue for the admin panel, copied from the client
 * site (ant-client src/Pages/AuraCasino/auraCasinoData.ts). Keep both in sync.
 * Launch URL: {VITE_AURA_CASINO_URL}/{prefix}{token}/{VITE_AURA_OPERATOR_ID}/{launchId}
 */

const env = import.meta.env;
export const AURA_CASINO_URL = String(env.VITE_AURA_CASINO_URL || "https://auragaming.live")
  .trim()
  .replace(/\/+$/, "");
export const AURA_OPERATOR_ID = String(env.VITE_AURA_OPERATOR_ID || "9689").trim();
// Aura routes wallet callbacks by this prefix on our token (same as the client site).
export const AURA_TOKEN_PREFIX = String(env.VITE_AURA_TOKEN_PREFIX ?? "ant999-").trim();

export const AURA_TABS = ["All Games", "Teenpatti", "Poker", "Roulette", "Baccarat", "Virtual"];

export const auraCasinoCollections = {
  liveDealerChipUI: [
    { name: 'Teenpatti T20', gameId: 56768, launchId: '567681', tab: 'Teenpatti', thumb: 'https://newbucket.sgp1.cdn.digitaloceanspaces.com/liveDealerBetslipUI/tpt20-new.avif' },
    { name: 'Dragon Tiger', gameId: 98790, launchId: '987901', thumb: 'https://newbucket.sgp1.cdn.digitaloceanspaces.com/liveDealerBetslipUI/DT-new.avif' },
    { name: '7 Up Down', gameId: 98789, launchId: '987891', thumb: 'https://newbucket.sgp1.cdn.digitaloceanspaces.com/liveDealerBetslipUI/7updown-new.avif' },
    { name: 'Hi Low', gameId: 56968, launchId: '569681', thumb: 'https://newbucket.sgp1.cdn.digitaloceanspaces.com/liveDealerBetslipUI/hightlow-new.avif' },
    { name: '2 Card Teenpatti', gameId: 67660, launchId: '676601', tab: 'Teenpatti', thumb: 'https://newbucket.sgp1.cdn.digitaloceanspaces.com/liveDealerBetslipUI/2cardTP-new.avif' },
    { name: 'Muflis Teenpatti', gameId: 67600, launchId: '676001', tab: 'Teenpatti', thumb: 'https://newbucket.sgp1.cdn.digitaloceanspaces.com/liveDealerBetslipUI/muflis-new.avif' },
    { name: 'Andar Bahar', gameId: 87564, launchId: '875641', thumb: 'https://newbucket.sgp1.cdn.digitaloceanspaces.com/liveDealerBetslipUI/andarbahar-new.avif' },
    { name: 'Queen Race', gameId: 67620, launchId: '676201', thumb: 'https://newbucket.sgp1.cdn.digitaloceanspaces.com/liveDealerBetslipUI/queenrace-new.avif' },
    { name: 'Poker 20-20', gameId: 67567, launchId: '675671', tab: 'Poker', thumb: 'https://newbucket.sgp1.cdn.digitaloceanspaces.com/liveDealerBetslipUI/poker2020-new.avif' },
    { name: 'Bollywood Casino', gameId: 67570, launchId: '675701', thumb: 'https://newbucket.sgp1.cdn.digitaloceanspaces.com/liveDealerBetslipUI/bollywoodcasino-new.avif' },
    { name: 'Teenpatti 1 Day', gameId: 56767, launchId: '567671', tab: 'Teenpatti', thumb: 'https://newbucket.sgp1.cdn.digitaloceanspaces.com/liveDealerBetslipUI/TPoneday-new.avif' },
    { name: 'Roulette', gameId: 98788, launchId: '987881', tab: 'Roulette', thumb: 'https://newbucket.sgp1.cdn.digitaloceanspaces.com/liveDealerBetslipUI/roulette-new.avif' },
    { name: 'Amar Akbar Anthony', gameId: 98791, launchId: '987911', thumb: 'https://newbucket.sgp1.cdn.digitaloceanspaces.com/liveDealerBetslipUI/aaa-new.avif' },
    { name: 'Baccarat', gameId: 92038, launchId: '920381', tab: 'Baccarat', thumb: 'https://newbucket.sgp1.cdn.digitaloceanspaces.com/liveDealerBetslipUI/baccarat-new.avif' },
    { name: 'Race to 17', gameId: 67710, launchId: '677101', thumb: 'https://newbucket.sgp1.cdn.digitaloceanspaces.com/liveDealerBetslipUI/raceto17-new.avif' },
    { name: 'Trio', gameId: 67610, launchId: '676101', thumb: 'https://newbucket.sgp1.cdn.digitaloceanspaces.com/liveDealerBetslipUI/trio-new.avif' },
    { name: 'Teenpatti Test', gameId: 67630, launchId: '676301', tab: 'Teenpatti', thumb: 'https://newbucket.sgp1.cdn.digitaloceanspaces.com/liveDealerBetslipUI/TPtest-new.avif' },
    { name: '3 Cards Judgement', gameId: 67670, launchId: '676701', thumb: 'https://newbucket.sgp1.cdn.digitaloceanspaces.com/liveDealerBetslipUI/3cardjudement-new.avif' },
    { name: 'Sicbo', gameId: 98566, launchId: '985661', thumb: 'https://newbucket.sgp1.cdn.digitaloceanspaces.com/liveDealerBetslipUI/sicbo-new.avif' },
    { name: 'Matka', gameId: 92037, launchId: '920371', thumb: 'https://newbucket.sgp1.cdn.digitaloceanspaces.com/liveDealerBetslipUI/matka-new.avif' },
    { name: '29 Card Baccarat', gameId: 67690, launchId: '676901', tab: 'Baccarat', thumb: 'https://newbucket.sgp1.cdn.digitaloceanspaces.com/liveDealerBetslipUI/29cardbaccarat-new.avif' },
  ],
  liveDealerBetslipUI: [
    { name: '7 Up Down', gameId: 98789, launchId: '98789', thumb: 'https://newbucket.sgp1.cdn.digitaloceanspaces.com/liveDealerBetslipUI/indian%20games%20posters-01.avif' },
    { name: 'Teenpatti T20', gameId: 56768, launchId: '56768', tab: 'Teenpatti', thumb: 'https://newbucket.sgp1.cdn.digitaloceanspaces.com/liveDealerBetslipUI/indian%20games%20posters-02.avif' },
    { name: 'Dragon Tiger', gameId: 98790, launchId: '98790', thumb: 'https://newbucket.sgp1.cdn.digitaloceanspaces.com/liveDealerBetslipUI/indian%20games%20posters-24.avif' },
    { name: 'Teenpatti 1 Day', gameId: 56767, launchId: '56767', tab: 'Teenpatti', thumb: 'https://newbucket.sgp1.cdn.digitaloceanspaces.com/liveDealerBetslipUI/indiangamesposters-04.avif' },
    { name: 'Hi Low', gameId: 56968, launchId: '56968', thumb: 'https://newbucket.sgp1.cdn.digitaloceanspaces.com/liveDealerBetslipUI/indian%20games%20posters-07.avif' },
    { name: 'Andar Bahar', gameId: 87564, launchId: '87564', thumb: 'https://newbucket.sgp1.cdn.digitaloceanspaces.com/liveDealerBetslipUI/indian%20games%20posters-05.avif' },
    { name: 'Roulette', gameId: 98788, launchId: '98788', tab: 'Roulette', thumb: 'https://newbucket.sgp1.cdn.digitaloceanspaces.com/liveDealerBetslipUI/indian%20games%20posters-18.avif' },
    { name: '32 Cards Casino', gameId: 56967, launchId: '56967', thumb: 'https://newbucket.sgp1.cdn.digitaloceanspaces.com/liveDealerBetslipUI/indian%20games%20posters-09.avif' },
    { name: '2 Cards Teenpatti', gameId: 67660, launchId: '67660', tab: 'Teenpatti', thumb: 'https://newbucket.sgp1.cdn.digitaloceanspaces.com/liveDealerBetslipUI/indian%20games%20posters-26.avif' },
    { name: 'Teenpatti Test', gameId: 67630, launchId: '67630', tab: 'Teenpatti', thumb: 'https://newbucket.sgp1.cdn.digitaloceanspaces.com/liveDealerBetslipUI/indian%20games%20posters-25.avif' },
    { name: 'Sicbo', gameId: 98566, launchId: '98566', thumb: 'https://newbucket.sgp1.cdn.digitaloceanspaces.com/liveDealerBetslipUI/indian%20games%20posters-19.avif' },
    { name: 'Poker', gameId: 67564, launchId: '67564', tab: 'Poker', thumb: 'https://newbucket.sgp1.cdn.digitaloceanspaces.com/liveDealerBetslipUI/indian%20games%20posters-08.avif' },
    { name: 'Super Over', gameId: 67720, launchId: '67720', thumb: 'https://newbucket.sgp1.cdn.digitaloceanspaces.com/liveDealerBetslipUI/indian%20games%20posters-31.avif' },
    { name: 'Amar Akbar Anthony', gameId: 98791, launchId: '98791', thumb: 'https://newbucket.sgp1.cdn.digitaloceanspaces.com/liveDealerBetslipUI/indian%20games%20posters-11.avif' },
    { name: 'Muflis Teenpatti', gameId: 67600, launchId: '67600', tab: 'Teenpatti', thumb: 'https://newbucket.sgp1.cdn.digitaloceanspaces.com/liveDealerBetslipUI/indian%20games%20posters-15.avif' },
    { name: 'Matka', gameId: 92037, launchId: '92037', thumb: 'https://newbucket.sgp1.cdn.digitaloceanspaces.com/liveDealerBetslipUI/indian%20games%20posters-03.avif' },
    { name: 'Baccarat', gameId: 92038, launchId: '92038', tab: 'Baccarat', thumb: 'https://newbucket.sgp1.cdn.digitaloceanspaces.com/liveDealerBetslipUI/indian%20games%20posters-13.avif' },
    { name: 'Trio', gameId: 67610, launchId: '67610', thumb: 'https://newbucket.sgp1.cdn.digitaloceanspaces.com/liveDealerBetslipUI/indian%20games%20posters-16.avif' },
    { name: 'Bollywood Casino', gameId: 67570, launchId: '67570', thumb: 'https://newbucket.sgp1.cdn.digitaloceanspaces.com/liveDealerBetslipUI/indian%20games%20posters-12.avif' },
    { name: '3 Cards Judgement', gameId: 67670, launchId: '67670', thumb: 'https://newbucket.sgp1.cdn.digitaloceanspaces.com/liveDealerBetslipUI/indian%20games%20posters-27.avif' },
    { name: 'Poker 20-20', gameId: 67567, launchId: '67567', tab: 'Poker', thumb: 'https://newbucket.sgp1.cdn.digitaloceanspaces.com/liveDealerBetslipUI/indian%20games%20posters-10.avif' },
    { name: '29 Card Baccarat', gameId: 67690, launchId: '67690', tab: 'Baccarat', thumb: 'https://newbucket.sgp1.cdn.digitaloceanspaces.com/liveDealerBetslipUI/indian%20games%20posters-29.avif' },
    { name: 'Teenpatti Open', gameId: 67640, launchId: '67640', tab: 'Teenpatti', thumb: 'https://newbucket.sgp1.cdn.digitaloceanspaces.com/liveDealerBetslipUI/indian%20games%20posters-23.avif' },
    { name: 'Race to 17', gameId: 67710, launchId: '67710', thumb: 'https://newbucket.sgp1.cdn.digitaloceanspaces.com/liveDealerBetslipUI/indian%20games%20posters-30.avif' },
    { name: 'Queen Race', gameId: 67620, launchId: '67620', thumb: 'https://newbucket.sgp1.cdn.digitaloceanspaces.com/liveDealerBetslipUI/indian%20games%20posters-20.avif' },
  ],
  fastGames: [
    { name: 'Teenpatti T20 Fast', gameId: 80001, launchId: '80001', tab: 'Teenpatti', thumb: 'https://newbucket.sgp1.cdn.digitaloceanspaces.com/liveDealerBetslipUI/TeenpattiT20Fast.avif' },
    { name: '7 Up Down Fast', gameId: 80002, launchId: '80002', thumb: 'https://newbucket.sgp1.cdn.digitaloceanspaces.com/liveDealerBetslipUI/7UpDownFast.avif' },
    { name: '2 Card Teenpatti Fast', gameId: 80003, launchId: '80003', tab: 'Teenpatti', thumb: 'https://newbucket.sgp1.cdn.digitaloceanspaces.com/liveDealerBetslipUI/2CardTeenpattiFast.avif' },
    { name: 'Dragon Tiger Fast', gameId: 80004, launchId: '80004', thumb: 'https://newbucket.sgp1.cdn.digitaloceanspaces.com/liveDealerBetslipUI/DragonTigerFast.avif' },
  ],
};

export const auraVirtualGames = [
  { name: 'Teenpatti One-Day (Virtual)', gameId: 56766, launchId: '56766', thumb: 'https://images.staticcontent.io/casino/img/56766.png' },
  { name: 'Teenpatti T20 (Virtual)', gameId: 56769, launchId: '56769', thumb: 'https://images.staticcontent.io/casino/img/56769.png' },
  { name: '32 Cards Casino (Virtual)', gameId: 56966, launchId: '56966', thumb: 'https://images.staticcontent.io/casino/img/56966.png' },
  { name: 'Hi Low (Virtual)', gameId: 56969, launchId: '56969', thumb: 'https://images.staticcontent.io/casino/img/56969.png' },
  { name: 'Poker  (Virtual)', gameId: 67563, launchId: '67563', thumb: 'https://images.staticcontent.io/casino/img/67563.png' },
  { name: 'Six Player Poker (Virtual)', gameId: 67566, launchId: '67566', thumb: 'https://images.staticcontent.io/casino/img/67566.png' },
  { name: 'Andar Bahar (Virtual)', gameId: 87565, launchId: '87565', thumb: 'https://images.staticcontent.io/casino/img/87565.png' },
  { name: 'Matka (Virtual)', gameId: 92036, launchId: '92036', thumb: 'https://images.staticcontent.io/casino/img/92036.png' },
  { name: 'Roulette (Virtual)', gameId: 98792, launchId: '98792', thumb: 'https://images.staticcontent.io/casino/img/98792.png' },
  { name: '7 Up & Down (Virtual)', gameId: 98793, launchId: '98793', thumb: 'https://images.staticcontent.io/casino/img/98793.png' },
  { name: 'Dragon Tiger (Virtual)', gameId: 98794, launchId: '98794', thumb: 'https://images.staticcontent.io/casino/img/98794.png' },
  { name: 'Amar Akbar Anthony (Virtual)', gameId: 98795, launchId: '98795', thumb: 'https://images.staticcontent.io/casino/img/98795.png' },
  { name: 'Poker 20-20 (virtual)', gameId: 67568, launchId: '67568', thumb: 'https://newbucket.sgp1.cdn.digitaloceanspaces.com/liveDealerBetslipUI/poker20.jpg' },
  { name: 'Bollywood Casino (virtual)', gameId: 67571, launchId: '67571', thumb: 'https://newbucket.sgp1.cdn.digitaloceanspaces.com/liveDealerBetslipUI/vbtable.jpg' },
  { name: 'Casino Meter (virtual)', gameId: 67576, launchId: '67576', thumb: 'https://newbucket.sgp1.cdn.digitaloceanspaces.com/liveDealerBetslipUI/cmeter.jpg' },
  { name: 'Casino War (virtual)', gameId: 67581, launchId: '67581', thumb: 'https://newbucket.sgp1.cdn.digitaloceanspaces.com/liveDealerBetslipUI/war.jpg' },
  { name: 'Muflis Teenpatti (virtual)', gameId: 67601, launchId: '67601', thumb: 'https://newbucket.sgp1.cdn.digitaloceanspaces.com/liveDealerBetslipUI/vteenmuf.jpg' },
  { name: 'Trio (virtual)', gameId: 67611, launchId: '67611', thumb: 'https://newbucket.sgp1.cdn.digitaloceanspaces.com/liveDealerBetslipUI/vtrio.jpg' },
  { name: 'Queen Race (virtual)', gameId: 67621, launchId: '67621', thumb: 'https://d2.fawk.app/assets/images/Games/Queen%20(virtual).png' },
  { name: 'Teenpatti Test (virtual)', gameId: 67631, launchId: '67631', thumb: 'https://newbucket.sgp1.cdn.digitaloceanspaces.com/liveDealerBetslipUI/teen9.jpg' },
  { name: 'Teenpatti Open (virtual)', gameId: 67641, launchId: '67641', thumb: 'https://d2.fawk.app/assets/images/Games/Teenpatti%20Open%20(virtual).png' },
  { name: 'Race 20-20 (virtual)', gameId: 90101, launchId: '90101', thumb: 'https://d2.fawk.app/assets/images/Games/Race%2020-20%20(Virtual).png' },
  { name: 'Baccarat (virtual)', gameId: 92039, launchId: '92039', thumb: 'https://d2.fawk.app/assets/images/Games/Baccarat%20(Virtual).png' },
];

export const auraCasinoGames = Object.values(auraCasinoCollections).flat();



/** Aura's crash game (Aviator). */
export const AURA_CRASH_GAME = { name: "Aviator", gameId: 67722, launchId: "677222", thumb: "" };

// One entry per table (gameId): some tables sit in two collections above.
const seenTables = new Set();
export const auraTables = [...auraCasinoGames, ...auraVirtualGames, AURA_CRASH_GAME].filter(
  (game) => !seenTables.has(game.gameId) && seenTables.add(game.gameId)
);

export function getAuraGamesByTab(tab = "All Games") {
  if (tab === "Virtual") return auraVirtualGames;
  if (tab === "All Games") return auraCasinoGames;
  return auraCasinoGames.filter((game) => game.tab === tab);
}

export function resolveAuraGame(value) {
  const id = String(value || "").trim();
  if (!id) return null;
  const games = [...auraCasinoGames, ...auraVirtualGames, AURA_CRASH_GAME];
  return (
    games.find((game) => String(game.launchId) === id) ||
    games.find((game) => String(game.gameId) === id) ||
    null
  );
}

// Live-dealer and virtual tables open as gameId + "2" (Teenpatti T20 -> 567682),
// the same table version the client site opens. Fast games keep their own IDs.
const ADMIN_UI_GAMES = new Set([
  ...auraCasinoCollections.liveDealerChipUI,
  ...auraCasinoCollections.liveDealerBetslipUI,
  ...auraVirtualGames,
]);

export function getAuraLaunchId(game) {
  if (!game) return "";
  return ADMIN_UI_GAMES.has(game) ? `${game.gameId}2` : String(game.launchId || game.gameId || "");
}

export function buildAuraGameUrl(token, launchId) {
  const cleanToken = String(token || "").trim();
  if (!AURA_CASINO_URL || !AURA_OPERATOR_ID || !cleanToken || !launchId) return "";
  const auraToken =
    !AURA_TOKEN_PREFIX || cleanToken.startsWith(AURA_TOKEN_PREFIX)
      ? cleanToken
      : `${AURA_TOKEN_PREFIX}${cleanToken}`;
  return `${AURA_CASINO_URL}/${encodeURIComponent(auraToken)}/${encodeURIComponent(AURA_OPERATOR_ID)}/${encodeURIComponent(launchId)}`;
}
