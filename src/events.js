// The events in the game. The website shows each one only while it is open
// there, and the normal design comes back by itself in between.
// Dates are the first and the last day, the same as in the game.
export const events = [
  {
    id: 'winter-house',
    opens: '2026-12-24',
    closes: '2027-01-10',
    name: 'The Winter House',
    nav: 'Winter House',
    label: 'Holiday Special',
    until: '10 January',
    dates: '24 December to 10 January',
    image: 'winter-house',
    heroCopy: 'The lights are on in a house that has been empty since 1958. Step inside the Winter House, a holiday mystery in our free hidden-object game for Android.',
    heroButton: 'Enter the Winter House',
    // Title, text, picture and its description.
    rooms: [
      ['The Snowy Porch', 'Music is playing in a house that has been empty since 1958.', 'snowy-porch', 'A snow-covered porch with a red door, a snowman and a sleigh'],
      ['The Christmas Parlour', 'The music stops when you come in. The guests are gone.', 'christmas-parlour', 'An old parlour with a Christmas tree, stockings and a low fire'],
      ['The Christmas Kitchen', 'Dinner is on the table, and nobody has cooked here in years.', 'christmas-kitchen', 'A dark kitchen with a table laid for Christmas dinner'],
      ["Elsie's Bedroom", 'A child\u2019s room, and a trunk packed for a journey.', 'elsies-bedroom', 'A moonlit attic bedroom with a quilted bed and a leather trunk'],
      ['The New Year Clock Room', 'The great clock has lost its long hand. Let the New Year in.', 'clock-room', 'A panelled room with a great clock, a long table and silver streamers'],
    ],
  },
  {
    id: 'lovers-letters',
    opens: '2027-02-01',
    closes: '2027-02-16',
    name: "The Lovers' Letters",
    nav: "Lovers' Letters",
    label: "Valentine's Special",
    until: '16 February',
    dates: '1 to 16 February',
    image: 'lovers-letters',
    heroCopy: "They wrote to each other in secret. Then, one January, the letters stopped. Find out why in The Lovers' Letters, a Valentine's mystery in our free hidden-object game for Android.",
    heroButton: 'Read the letters',
    rooms: [
      ['The Rose Garden', 'Someone has left a lamp burning by the sundial.', 'rose-garden', 'A frosty rose garden at dusk, with an oil lamp beside a stone sundial'],
      ["The Gardener's Cottage", 'A suitcase on the bed, and papers flying in the wind.', 'gardeners-cottage', 'A small cottage room with a patchwork bed and an open fire'],
      ['The Conservatory', 'This is where they danced. She left rhymes, not names.', 'conservatory', 'A glass conservatory at night with a fountain and rain on the roof'],
      ["Henry's Room", 'His father walks the corridor at night. Keep still.', 'henrys-room', 'A dark blue bedroom with a green desk lamp and tall double doors'],
      ['The Writing Room', 'Candles, a locked desk, and the last letter.', 'writing-room', 'A room with rose wallpaper, a marble fireplace and a writing table by the window'],
    ],
  },
];

export function currentEvent(now = new Date()) {
  const pad = (value) => String(value).padStart(2, '0');
  let today = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
  // Preview on your own computer (npm run dev): add ?date=2027-02-14 to the address.
  if (import.meta.env.DEV && typeof window !== 'undefined') {
    today = new URLSearchParams(window.location.search).get('date') || today;
  }
  return events.find((event) => today >= event.opens && today <= event.closes);
}
