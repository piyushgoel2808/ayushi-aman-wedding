/**
 * Central configuration for Ayushi & Aman's Wedding Invitation.
 * Edit values here to update the countdown, calendar, venue, contacts,
 * theme ("rani" | "emerald" | "ivory"), or Wishes submission mode.
 */
window.INVITE_CONFIG = {
  // Default theme: "rani" (default deep maroon & rani pink doors),
  // "emerald" (Panna green doors), or "ivory" (Ivory doors).
  theme: "rani",

  // Couple & display details
  coupleShort: "Ayushi & Aman",
  brideFirst: "Ayushi",
  groomFirst: "Aman",
  devanagariAccent: "शुभ विवाह",
  dateDisplayShort: "27 · 01 · 2027",
  dateDisplayFull: "Wednesday, 27th January 2027",

  // Countdown target: 27 Jan 2027, 8:00 PM IST (+05:30)
  eventStartISO: "2027-01-27T20:00:00+05:30",
  // Calendar end time (includes 5:00 AM Vidaai on the morning of 28 Jan 2027 IST)
  eventEndISO: "2027-01-28T05:30:00+05:30",

  // Venue
  venue: {
    name: "Seven Seas Hotel",
    addressLine: "12, Mangalam Place, Sector 3, Rohini, New Delhi – 110085",
    fullText: "Seven Seas Hotel, 12, Mangalam Place, Sector 3, Rohini, New Delhi – 110085",
    latitude: 28.70037,
    longitude: 77.11491,
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Seven+Seas+Hotel,+12+Mangalam+Place,+Sector+3,+Rohini,+New+Delhi+110085",
    embedUrl:
      "https://maps.google.com/maps?q=Seven%20Seas%20Hotel%2C%2012%20Mangalam%20Place%2C%20Sector%203%2C%20Rohini%2C%20New%20Delhi%20110085&t=&z=15&ie=UTF8&iwloc=&output=embed"
  },

  // Contacts for R.S.V.P. / Contact cards
  contacts: [
    {
      name: "Amit Garg",
      phoneDisplay: "9899196991",
      phoneE164: "+919899196991",
      waNumber: "919899196991"
    },
    {
      name: "Sumit Garg",
      phoneDisplay: "9811190119",
      phoneE164: "+919811190119",
      waNumber: "919811190119"
    }
  ],

  // Wishes & Blessings submission
  // Default "whatsapp": opens a prefilled WhatsApp message to Amit Garg (zero backend).
  // Optional "web3forms": set mode to "web3forms" and add your free access key below.
  wishes: {
    mode: "whatsapp",
    recipientName: "Amit Garg",
    whatsappNumber: "919899196991",
    web3formsAccessKey: ""
  },

  // Media assets (copied from reference template; swap any file in assets/ with your own)
  media: {
    film: "assets/film.mp4",
    filmPoster: "assets/film_poster.jpg",
    reveal: "assets/reveal.mp4",
    curtainPoster: "assets/curtain.webp",
    loop: "assets/loop.mp4",
    coupleStill: "assets/couple.webp",
    ganesh: "assets/ganesh.webp",
    venuePhoto: "assets/venue.webp"
  },

  // Calendar event details
  calendar: {
    title: "Wedding of Ayushi & Aman",
    details:
      "With the blessings of Almighty & our Elders, join us to celebrate the wedding of Ayushi & Aman.\n\n" +
      "Wedding Programme — Wednesday, 27th January 2027\n" +
      "• Reception of Barat: 8:00 PM\n" +
      "• Dinner: 9:00 PM\n" +
      "• Vidaai: 5:00 AM (Taron Ki Chaav Mein)\n\n" +
      "Venue: Seven Seas Hotel, 12, Mangalam Place, Sector 3, Rohini, New Delhi – 110085"
  }
};
