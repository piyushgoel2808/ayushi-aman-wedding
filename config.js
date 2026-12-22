/**
 * Central configuration for Ayushi & Aman's Wedding Invitation.
 * Edit values here to update countdown, calendar, venue, contacts, or theme.
 */
window.INVITE_CONFIG = {
  // Default theme: "rani" (deep maroon & rani pink doors),
  // "emerald" (Panna green doors), or "ivory" (Ivory doors).
  theme: "rani",

  // Countdown target: 27 Jan 2027, 8:00 PM IST (+05:30)
  eventStartISO: "2027-01-27T20:00:00+05:30",
  // Calendar end time (includes 5:00 AM Vidaai on the morning of 28 Jan 2027 IST)
  eventEndISO: "2027-01-28T05:30:00+05:30",

  // Venue
  venue: {
    name: "Seven Seas Hotel",
    fullText: "Seven Seas Hotel, 12, Mangalam Place, Sector 3, Rohini, New Delhi – 110085",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Seven+Seas+Hotel,+12+Mangalam+Place,+Sector+3,+Rohini,+New+Delhi+110085",
    embedUrl:
      "https://maps.google.com/maps?q=Seven%20Seas%20Hotel%2C%2012%20Mangalam%20Place%2C%20Sector%203%2C%20Rohini%2C%20New%20Delhi%20110085&t=&z=15&ie=UTF8&iwloc=&output=embed"
  },

  // Media assets
  media: {
    coupleVideo: "assets/couple-reveal.mp4",
    couplePoster: "assets/couple-poster.jpg",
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
      "Venue: Seven Seas Hotel, 12, Mangalam Place, Sector 3, Rohini, New Delhi – 110085\n\n" +
      "Contact: Amit Garg (9899196991) | Sumit Garg (9811190119)"
  }
};
