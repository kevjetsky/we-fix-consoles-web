// From the We-Fix-Consoles Google listing (checked 2027-01-01). Update the
// rating and count from the listing now and then. The rating is text so a 5.0
// does not show as 5.
export const GOOGLE_RATING = {
  stars: '5.0',
  count: 85,
  url: 'https://maps.google.com/?cid=3789396990513343916',
};

// Short quotes from real Google reviews, word for word, with the reviewer's
// first name and last initial. Add more as { name, text }.
export const REVIEW_QUOTES: { name: string; text: string }[] = [
  { name: 'Tenora R.', text: 'Amazing Same DAY Service! 10/10 highly recommend.' },
];
