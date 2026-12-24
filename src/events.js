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
    id: 'crescent-nights',
    opens: '2027-02-25',
    closes: '2027-03-14',
    name: 'Nights of the Crescent',
    nav: 'Crescent Nights',
    label: 'Ramadan Special',
    until: '14 March',
    dates: '25 February to 14 March',
    image: 'crescent-nights',
    heroCopy: 'Every night somebody left a lantern in the lane. Tonight nobody has. Find out why in Nights of the Crescent, a Ramadan mystery in our free hidden-object game for Android.',
    heroButton: 'Enter Lantern Lane',
    rooms: [
      ['The Night Bazaar', 'The stalls are closed and the lane is dark. Move your lantern to see.', 'night-bazaar', 'An old bazaar lane at night, with closed stalls under a string of brass lanterns'],
      ["The Lantern Maker's Workshop", 'His bench is still warm, and he is not here.', 'lantern-workshop', 'A lantern workshop with a lit oil lamp on the bench and tools on the wall'],
      ['The Courtyard Kitchen', 'Every pot is on the fire. Wipe the steam away.', 'courtyard-kitchen', 'A warm kitchen with copper pots on a clay stove and an arch to the courtyard'],
      ['The Rooftop', 'All the roofs are waiting for the moon.', 'lantern-rooftop', 'A rooftop under a dark blue sky, with a rope bed and the old city beyond'],
    ],
  },
];

export function currentEvent(now = new Date()) {
  const pad = (value) => String(value).padStart(2, '0');
  let today = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
  // Preview on your own computer (npm run dev): add ?date=2027-03-01 to the address.
  if (import.meta.env.DEV && typeof window !== 'undefined') {
    today = new URLSearchParams(window.location.search).get('date') || today;
  }
  return events.find((event) => today >= event.opens && today <= event.closes);
}
