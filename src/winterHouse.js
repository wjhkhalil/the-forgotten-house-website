// The Holiday Special. The website shows it only while it is open in the game,
// so the normal design comes back by itself on 11 January.
const OPENS = '2026-12-24';
const CLOSES = '2027-01-10';

export function isWinterHouseOpen(now = new Date()) {
  const pad = (value) => String(value).padStart(2, '0');
  const today = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
  return today >= OPENS && today <= CLOSES;
}

export const rooms = [
  ['The Snowy Porch', 'Music is playing in a house that has been empty since 1958.', 'snowy-porch', 'A snow-covered porch with a red door, a snowman and a sleigh'],
  ['The Christmas Parlour', 'The music stops when you come in. The guests are gone.', 'christmas-parlour', 'An old parlour with a Christmas tree, stockings and a low fire'],
  ['The Christmas Kitchen', 'Dinner is on the table, and nobody has cooked here in years.', 'christmas-kitchen', 'A dark kitchen with a table laid for Christmas dinner'],
  ["Elsie's Bedroom", 'A child\u2019s room, and a trunk packed for a journey.', 'elsies-bedroom', 'A moonlit attic bedroom with a quilted bed and a leather trunk'],
  ['The New Year Clock Room', 'The great clock has lost its long hand. Let the New Year in.', 'clock-room', 'A panelled room with a great clock, a long table and silver streamers'],
];
