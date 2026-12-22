/**
 * Single source of truth for Ayushi & Aman's Wedding Invitation.
 * Edit values here — index.html hydrates dynamically from this object.
 */
window.INVITE_CONFIG = {
  couple: {
    bride: "Ayushi",
    groom: "Aman",
    brideUpper: "AYUSHI",
    groomUpper: "AMAN",
    displayLine: "Ayushi weds Aman",
    closingLine: "With love and gratitude, the Garg & Aggarwal families"
  },

  devanagariTitle: "शुभ विवाह",
  blessingLine:
    "With the blessings of Almighty & our Elders, together with our families, we joyfully invite you to celebrate the wedding of Ayushi & Aman.",

  // Families (exact wording — do not invent or alter)
  families: {
    bride: {
      label: "The Bride",
      name: "AYUSHI",
      parentsLabel: "Daughter of",
      parents: "Mrs. Rachna Garg & Mr. Amit Garg",
      grandparentsLabel: "Granddaughter of",
      grandparents: "Late Mrs. Sushila Rani & Late Mr. Jai Chand Garg"
    },
    groom: {
      label: "The Groom",
      name: "AMAN",
      parentsLabel: "Son of",
      parents: "Mrs. Meena Aggarwal & Mr. Mukesh Aggarwal",
      grandparentsLabel: "Grandson of",
      grandparents: "Mrs. Chameli Devi & Mr. Ishwar Chand Mittal"
    }
  },

  // Wedding date & times (IST +05:30)
  date: {
    dayOfWeek: "Wednesday",
    dayNumber: "27",
    monthYear: "January 2027",
    fullDisplay: "Wednesday, 27th January 2027",
    shortDisplay: "27 January 2027",
    eventStartISO: "2027-01-27T20:00:00+05:30",
    eventEndISO: "2027-01-28T05:30:00+05:30"
  },

  // Wedding programme (exact wording)
  programme: [
    { time: "8:00 PM", title: "Reception of Barat", note: "" },
    { time: "9:00 PM", title: "Dinner", note: "" },
    { time: "5:00 AM", title: "Vidaai", note: "Taron Ki Chaav Mein" }
  ],

  // Venue (exact address)
  venue: {
    name: "Seven Seas Hotel",
    addressLine1: "12, Mangalam Place, Sector 3,",
    addressLine2: "Rohini, New Delhi – 110085",
    fullText: "Seven Seas Hotel, 12, Mangalam Place, Sector 3, Rohini, New Delhi – 110085",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Seven+Seas+Hotel,+12+Mangalam+Place,+Sector+3,+Rohini,+New+Delhi+110085",
    embedUrl:
      "https://maps.google.com/maps?q=Seven%20Seas%20Hotel%2C%2012%20Mangalam%20Place%2C%20Sector%203%2C%20Rohini%2C%20New%20Delhi%20110085&t=&z=15&ie=UTF8&iwloc=&output=embed"
  },

  // Contact (leave relation empty until confirmed by the family)
  contacts: [
    {
      name: "Amit Garg",
      relation: "",
      phoneDisplay: "+91 98991 96991",
      phoneHref: "tel:+919899196991"
    },
    {
      name: "Sumit Garg",
      relation: "",
      phoneDisplay: "+91 98111 90119",
      phoneHref: "tel:+919811190119"
    }
  ],

  // Media assets
  media: {
    coupleVideo: "assets/couple-reveal.mp4",
    couplePoster: "assets/couple-poster.jpg",
    ganesh: "assets/ganesh.webp"
  },

  // Calendar event text
  calendar: {
    title: "Wedding of Ayushi & Aman",
    details:
      "With the blessings of Almighty & our Elders, together with our families, we joyfully invite you to celebrate the wedding of Ayushi & Aman.\n\n" +
      "Wedding Programme — Wednesday, 27th January 2027\n" +
      "• Reception of Barat: 8:00 PM\n" +
      "• Dinner: 9:00 PM\n" +
      "• Vidaai: 5:00 AM (Taron Ki Chaav Mein)\n\n" +
      "Venue: Seven Seas Hotel, 12, Mangalam Place, Sector 3, Rohini, New Delhi – 110085\n\n" +
      "Contact: Amit Garg (+91 98991 96991) | Sumit Garg (+91 98111 90119)"
  }
};
