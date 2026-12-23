/**
 * Central configuration for Ayushi & Aman's Wedding Invitation.
 * Edit values here to update countdown, calendar, venue, or media.
 */
window.INVITE_CONFIG = {
  // Countdown target: 27 Jan 2027, 8:30 PM IST (+05:30)
  eventStartISO: "2027-01-27T20:30:00+05:30",
  // Calendar end time (includes 5:00 AM Vidaai on the morning of 28 Jan 2027 IST)
  eventEndISO: "2027-01-28T05:30:00+05:30",

  // Venue
  venue: {
    name: "Seven Seas Banquet & Lawn",
    fullText: "Seven Seas Banquet & Lawn, B-28, Lawrence Road Industrial Area, Near Britannia Chowk, New Delhi – 110035",
    directionsUrl: "https://share.google/3qdcBUDf0S5TntieS",
    embedUrl:
      "https://maps.google.com/maps?q=Seven%20Seas%20Banquet%20%26%20Lawn%2C%20B-28%2C%20Lawrence%20Road%20Industrial%20Area%2C%20New%20Delhi%20110035&t=&z=15&ie=UTF8&iwloc=&output=embed"
  },

  // Media assets
  media: {
    coupleVideo: "assets/couple-reveal.mp4",
    couplePoster: "assets/couple-poster.jpg",
    coupleVideo2: "assets/couple-reveal-2.mp4",
    couplePoster2: "assets/couple-poster-2.jpg",
    closingVideo: "assets/closing-keepsake.mp4",
    closingPoster: "assets/closing-poster.jpg",
    song: "assets/song.mp3",
    ganesh: "assets/ganesh.webp",
    venuePhoto: "assets/venue-lawn.webp",
    venuePhotos: [
      { src: "assets/venue-lawn.webp?v=12", label: "Lawn & Pavilion" },
      { src: "assets/venue-entrance.webp?v=12", label: "Main Entrance" }
    ]
  },

  // Calendar event details
  calendar: {
    title: "Wedding of Ayushi & Aman",
    details:
      "With the blessings of Almighty & our Elders, join us to celebrate the wedding of Ayushi & Aman.\n\n" +
      "Wedding Programme — Wednesday, 27th January 2027\n" +
      "• Reception of Barat: 8:30 PM\n" +
      "• Dinner: 9:00 PM\n" +
      "• Vidaai: 5:00 AM (Taron Ki Chaav Mein)\n\n" +
      "Venue: Seven Seas Banquet & Lawn, B-28, Lawrence Road Industrial Area, Near Britannia Chowk, New Delhi – 110035\n\n" +
      "Contact: Amit Garg (9899196991) | Sumit Garg (9811190119)"
  }
};
