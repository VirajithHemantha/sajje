export const EVENT = {
  title: "An Evening of Music & Memories",
  date: "15 January 2027",
  time: "6:30 PM onwards",
  venue: "Wave Bolgoda",
  price: "Rs. 1,500/=",
  /** Google Form where guests reserve their tickets */
  tickets: "https://forms.gle/jH9nbuCNPWcSQefm6",
  contacts: [
    { name: "Maleesha", phone: "075 324 8336", tel: "+94753248336" },
    { name: "Nethmal", phone: "076 901 7535", tel: "+94769017535" },
  ],
  organiser: "N-Entertainment International",
  /** 6:30 PM in Sri Lanka (UTC+5:30) */
  startsAt: Date.parse("2027-01-15T18:30:00+05:30"),
  /** Google Maps listing: WAVE BOLGODA, 4 Upper Indibedda Rd, Moratuwa 10400 */
  directions:
    "https://www.google.com/maps/dir/?api=1&destination=" +
    encodeURIComponent("WAVE BOLGODA, 4 Upper Indibedda Rd, Moratuwa 10400, Sri Lanka"),
};
