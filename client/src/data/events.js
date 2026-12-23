import { data } from "react-router-dom";

export const events = [
  {
    id: 1,
    title: "Sunday Worship Service",
    description:
      "Join us every Sunday at 10 AM for our weekly worship service. Experience uplifting music, inspiring sermons, and a welcoming community.",
    detailedDescription:
      "<h1>Sunday Worship Service</h1><p>Join us every Sunday at 10 AM for our weekly worship service. Experience uplifting music, inspiring sermons, and a welcoming community. Our services are designed to help you grow in your faith and connect with others. We look forward to worshiping with you!</p>",
    date: "Sunday",
    startTime: "10:00 AM",
    endTime: "11:30 AM",
    location: "220 Church Sanctuary",
    category: "Worship",
    recurring: true,
    isVideo: false,
    mediaPath: "/events/sunday_worship_service/flyer.jpg",
    registrationLink: null,
  },
  {
    id: 2,
    title: "220 WILDERNESS CAMPING TRIP",
    description:
      "Join us for a weekend camping trip to enjoy nature and fellowship. We will have activities for all ages, including hiking, games, and a campfire.",
    detailedDescription:
      "<h1>Camping Trip</h1><p>Join us for a weekend camping trip to enjoy nature and fellowship. We will have activities for all ages, including hiking, games, and a campfire. This is a great opportunity to connect with others in our community and experience the beauty of God's creation. Don't forget to bring your camping gear!</p>",
    date: "October 6-8, 2023",
    startTime: "",
    endTime: "",
    location: "Austin, TX",
    category: "Fellowship",
    recurring: false,
    isVideo: false,
    mediaPath: "/events/220_wilderness_camping_trip/flyer.jpg",
    registrationLink: null,
  },
  {
    id: 3,
    title: "Girl's Conference",
    description:
      "A special conference for girls to grow in their faith and build friendships.",
    detailedDescription:
      "<h1>Girl's Conference</h1><p>A special conference for girls to grow in their faith and build friendships. We will have engaging activities, inspiring speakers, and opportunities to connect with other girls in our community.</p>",
    date: "February 17-18, 2024",
    startTime: "Feb 17 1:00 PM",
    endTime: "Feb 18 10:00 AM",
    location: "220 Church Sanctuary",
    category: "Conference",
    recurring: false,
    isVideo: true,
    mediaPath: "/events/girls_conference/girls_conference.mp4",
    registrationLink: null,
  },
  {
    id: 4,
    title: "Spring Break Conference",
    description:
      "📣 Spring Break is almost here!! Join our conference “ARISE” March 14-16, and don’t forget to bring a friend! You don’t want to miss this!! Service will be in the Chapel (the adult service room) and on Sunday it will be in the 220 room.",
    detailedDescription:
      "<h1>Spring Break Conference</h1><p>📣 Spring Break is almost here!! Join our conference “ARISE” March 14-16, and don’t forget to bring a friend! You don’t want to miss this!! Service will be in the Chapel (the adult service room) and on Sunday it will be in the 220 room.</p>",
    date: "March 14-16, 2025",
    startTime: "Mar 14 7:00 PM",
    endTime: "Mar 16 10:00 AM",
    location: "220 Church Sanctuary",
    category: "Conference",
    recurring: false,
    isVideo: false,
    mediaPath: "/events/spring_conference_2025/flyer.jpg",
    registrationLink: null,
  },
  {
    id: 5,
    title: "Basketball Tournament",
    description:
      "PHASE ONE OF SATURDAY’S ACTIVITIES IS OUT. BE SURE TO FILL OUT THE FORM. WE GOT SO MUCH PLANNED! WE CANT WAIT TO SEE ALL OF YALL HERE. DON’T FORGET TO INVITE YOUR FRIENDS!!!!",
    detailedDescription:
      "<h1>Basketball Tournament</h1><p>PHASE ONE OF SATURDAY’S ACTIVITIES IS OUT. BE SURE TO FILL OUT THE FORM. WE GOT SO MUCH PLANNED! WE CANT WAIT TO SEE ALL OF YALL HERE. DON’T FORGET TO INVITE YOUR FRIENDS!!!!</p>",
    date: "March 15, 2025",
    startTime: "Mar 15 4:00 PM",
    endTime: "Mar 15 8:00 PM",
    location: "11110 Garland Rd, Dallas, TX 75218",
    category: "Recreation",
    recurring: false,
    isVideo: false,
    mediaPath: "/events/basketball_tournament/flyer.jpg",
    registrationLink: null,
  },
  {
    id: 6,
    title: "Consecrated Conference",
    description:
      "Join 220’s Young Adult Thanksgiving Conference……Consecrated!!!!! Experience three powerful days of worship, growth, and transformation! Be inspired by dynamic speakers: Pastor Nebiye Kelile, Ermmias Teclemariam, and Pastor Issrome Abraham.",
    detailedDescription:
      "<h1>Consecrated Conference</h1><p>Join 220’s Young Adult Thanksgiving Conference……Consecrated!!!!! Experience three powerful days of worship, growth, and transformation! Be inspired by dynamic speakers: Pastor Nebiye Kelile, Ermmias Teclemariam, and Pastor Issrome Abraham.</p>",
    date: "November 20-22, 2025",
    startTime: "Nov 20 7:00 PM",
    endTime: "Nov 22 10:00 AM",
    location: "220 Church Sanctuary",
    category: "Conference",
    recurring: false,
    isVideo: false,
    mediaPath: "/events/consecrated_2025/flyer.jpg",
    registrationLink: null,
  },
  {
    id: 7,
    title: "Christmas Eve 2025",
    description:
      "Join us as we celebrate the true reason for the season: Jesus 🤍",
    detailedDescription:
      "<h1>Christmas Eve 2025</h1><p>Join us as we celebrate the true reason for the season: Jesus 🤍</p><br/><p>'Today in the town of David a Savior has been born to you; He is the Messiah, the Lord.' Luke 2:11</p><br/><p>Come worship, play games, connect, and experience the joy of Christmas with us. Bring a friend & don’t miss it! 🎶✨",
    date: "December 24, 2025",
    startTime: "Dec 24 4:30 PM",
    endTime: "Dec 24 10:00 PM",
    location: "11110 Garland Rd, Dallas, TX 75218",
    category: "Celebration",
    recurring: false,
    isVideo: false,
    mediaPath: "/events/christmas_eve_2025/flyer.jpg",
    registrationLink: null,
  },
  {
    id: 8,
    title: "New Year's Eve 2026",
    description:
      "Join us as we say goodbye to 2025 and welcome the new year with worship, reflection, and community! 🎉✨",
    detailedDescription:
      "<h1>New Year's Eve 2026</h1><p>Join us as we say goodbye to 2025 and welcome the new year with worship, reflection, and community! 🎉✨</p><br/><p>The Lord will make a way for all. Our prayer is that we are encouraged to step into this new year with faith and not fear. What He has planned is far greater, and much bigger than what we are leaving behind.</p><br/><p>'Therefore, if anyone is in Christ, he is a new creation. The old has passed away; behold, the new has come.' 2 Corinthians 5:17 ESV</p>",
    date: "December 31, 2025",
    startTime: "Dec 31 8:00 PM",
    endTime: "Dec 31 10:00 PM",
    location: "11110 Garland Rd, Dallas, TX 75218",
    category: "Celebration",
    recurring: false,
    isVideo: false,
    mediaPath: "/events/new_years_eve_2026/flyer.jpg",
    registrationLink: null,
  },
  {
    id: 9,
    title: "Spring Break Conference 2026 - IT IS WRITTEN",
    description:
      "Join us for an incredible week of faith, fellowship, and fun during our Spring Break Conference!",
    detailedDescription:
      "<h1>Spring Break Conference 2026 - IT IS WRITTEN</h1><p>'If You said it, we believe it.'</p><br/><p>IT IS WRITTEN📖</p><br/><p>'Man shall not live by bread alone, but by every word that proceeds from the mouth of God.' Matthew 4:4</p><br/><p>Bring a friend. Come ready. Come expecting. We can’t wait to see you there!🤍</p>",
    date: "March 13-15, 2026",
    startTime: "Mar 13 9:00 AM",
    endTime: "Mar 15 5:00 PM",
    location: "11110 Garland Rd, Dallas, TX 75218",
    category: "Conference",
    recurring: false,
    isVideo: false,
    mediaPath: "/events/spring_conference_2026/flyer.jpg",
    registrationLink: null,
  },
  {
    id: 10,
    title: "Summer Camp 2026",
    description:
      "Join us for an unforgettable week of fun, faith, and friendship at our Summer Camp 2026! 🌞🏕️",
    detailedDescription:
      "<h1>Summer Camp 2026</h1><p>Join us for an unforgettable week of fun, faith, and friendship at our Summer Camp 2026! 🌞🏕️</p><br/><p>Experience exciting activities, inspiring worship, and meaningful connections with others in our community. This is a great opportunity to grow in your faith and make lasting memories. Don't miss out on the fun!</p>",
    date: "June 11-14, 2026",
    startTime: "Jun 11 9:00 AM",
    endTime: "Jun 14 5:00 PM",
    location: "Timberline Baptist Camp",
    category: "Camp",
    recurring: false,
    isVideo: false,
    mediaPath: "/events/summer_camp_2026/flyer.jpg",
    registrationLink: null,
  },
  {
    id: 11,
    title: "Volleyball Tournament 2026",
    description:
      "Get ready for a night of volleyball, fellowship, food, and lots of fun!",
    detailedDescription:
      '<h1>Volleyball Night</h1><p>Get ready for a night of <strong>volleyball, fellowship, food, and lots of fun!</strong> Whether you\'re playing to win or just coming to cheer everyone on, we\'d love to see you there.</p><br/><p>⚠️ <strong>Registration is required</strong> (no registration = no volleyball), so be sure to sign up if you\'re certain you can make it.</p><br/><p><a href="https://docs.google.com/forms/d/e/1FAIpQLSfQKspZSn3tDYaetQX-peJvRAgpjAvYmGMZh4IlSb_G6l0YLQ/viewform?usp=header" target="_blank" rel="noopener noreferrer">Register Here</a></p><br/><p>🏆 <strong>Prize for the winning team!</strong></p><br/><p>We can\'t wait to see you guys!!! 🏐🤍</p>',
    date: "July 10, 2026",
    startTime: "Jul 10 5:30 PM",
    endTime: "Jul 10 10:00 PM",
    location: "11110 Garland Rd, Dallas, TX 75218",
    category: "Recreation",
    recurring: false,
    isVideo: false,
    mediaPath: "/events/volleyball_tournament_2026/flyer.jpg",
    registrationLink: null,
  },
  {
    id: 12,
    title: "No Other Gods Conference 2026",
    description:
      "One God. One King. One true worship. Join us November 20–22 as we gather to seek Him above all else. 1 John 5:21",
    detailedDescription:
      "<h1>No Other Gods Conference 2026</h1><p>One God. One King. One true worship. Join us November 20–22 as we gather to seek Him above all else. 1 John 5:21</p><p>We are so excited to announce our annual conference, No Other Gods! This year, we will be gathering together to worship and seek the Lord with one heart and one mind. We can't wait to see you there!</p>",
    date: "November 20-22, 2026",
    startTime: "Nov 20 9:00 AM",
    endTime: "Nov 22 10:00 AM",
    location: "11110 Garland Rd, Dallas, TX 75218",
    category: "Conference",
    recurring: false,
    isVideo: false,
    mediaPath: "/events/no_other_gods_2026/flyer.jpg",
    registrationLink:
      "https://www.eventbrite.com/e/no-other-gods-conference-tickets-1998703548116?aff=oddtdtcreator",
  },
  {
    id: 13,
    title: "Christmas Eve Service 2026",
    description:
      "Join us on Christmas Eve at 6 PM at Gospel Light Eritrean Baptist Church for fellowship, games, and White Elephant!",
    detailedDescription:
      "<h1>Christmas Eve Service 2026</h1><p>Join us on Christmas Eve at 6 PM at Gospel Light Eritrean Baptist Church for fellowship, games, and White Elephant!</p>",
    date: "December 24, 2026",
    startTime: "Dec 24 6:00 PM",
    endTime: "",
    location: "Gospel Light Eritrean Baptist Church",
    category: "Celebration",
    recurring: false,
    isVideo: false,
    mediaPath: "/events/christmas_eve_2026/flyer.png",
    registrationLink: null,
  },
];

const weekdayMap = {
  sunday: 0,
  monday: 1,
  tuesday: 2,
  wednesday: 3,
  thursday: 4,
  friday: 5,
  saturday: 6,
};

const getStartOfDay = (date) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate());

const parseDateRange = (dateString) => {
  if (!dateString || typeof dateString !== "string") {
    return null;
  }

  const normalized = dateString.trim();
  const rangePattern = /^([A-Za-z]+)\s+(\d{1,2})(?:-(\d{1,2}))?,\s*(\d{4})$/;
  const rangeMatch = normalized.match(rangePattern);

  if (rangeMatch) {
    const [, monthName, startDayRaw, endDayRaw, yearRaw] = rangeMatch;
    const startDay = Number(startDayRaw);
    const endDay = Number(endDayRaw || startDayRaw);
    const year = Number(yearRaw);
    const monthIndex = new Date(`${monthName} 1, ${year}`).getMonth();

    if (Number.isNaN(monthIndex)) {
      return null;
    }

    return {
      start: getStartOfDay(new Date(year, monthIndex, startDay)),
      end: getStartOfDay(new Date(year, monthIndex, endDay)),
    };
  }

  const parsedDate = new Date(normalized);
  if (!Number.isNaN(parsedDate.getTime())) {
    const day = getStartOfDay(parsedDate);
    return { start: day, end: day };
  }

  return null;
};

const getRecurringWeekday = (event) => {
  const text = `${event?.date || ""} ${event?.description || ""}`.toLowerCase();

  for (const [weekdayName, weekdayIndex] of Object.entries(weekdayMap)) {
    if (text.includes(weekdayName)) {
      return weekdayIndex;
    }
  }

  return null;
};

const getNextOccurrence = (event, fromDate) => {
  const anchor = getStartOfDay(fromDate);

  if (event.recurring) {
    const weekday = getRecurringWeekday(event);
    if (weekday === null) {
      return null;
    }

    const dayOffset = (weekday - anchor.getDay() + 7) % 7;
    return new Date(
      anchor.getFullYear(),
      anchor.getMonth(),
      anchor.getDate() + dayOffset,
    );
  }

  const range = parseDateRange(event.date);
  if (!range) {
    return null;
  }

  return range.start;
};

export const isEventOnDate = (event, date) => {
  if (!event || !date) {
    return false;
  }

  const selectedDate = getStartOfDay(date);

  if (event.recurring) {
    const weekday = getRecurringWeekday(event);
    return weekday !== null && selectedDate.getDay() === weekday;
  }

  const range = parseDateRange(event.date);
  if (!range) {
    return false;
  }

  return selectedDate >= range.start && selectedDate <= range.end;
};

export const getUpcomingEvents = (fromDate = new Date()) => {
  const anchor = getStartOfDay(fromDate);

  return events
    .filter((event) => {
      if (event.recurring) {
        return true;
      }

      const range = parseDateRange(event.date);
      if (!range) {
        return false;
      }

      return range.end >= anchor;
    })
    .sort((eventA, eventB) => {
      const nextA = getNextOccurrence(eventA, anchor);
      const nextB = getNextOccurrence(eventB, anchor);

      if (!nextA && !nextB) return 0;
      if (!nextA) return 1;
      if (!nextB) return -1;

      return nextA.getTime() - nextB.getTime();
    });
};

// gets next conference event
export const getNextMajorEvent = (fromDate = new Date()) => {
  return events
    .filter((event) => {
      if (event.category === "Conference" || event.category === "Celebration") {
        const nextOccurrence = getNextOccurrence(event, fromDate);
        return nextOccurrence && nextOccurrence >= fromDate;
      }
      return false;
    })
    .sort((eventA, eventB) => {
      const nextA = getNextOccurrence(eventA, fromDate);
      const nextB = getNextOccurrence(eventB, fromDate);

      if (!nextA && !nextB) return 0;
      if (!nextA) return 1;
      if (!nextB) return -1;

      return nextA.getTime() - nextB.getTime();
    })[0];
};

export const getEventsForDate = (date, eventList = []) => {
  if (!date) {
    return [];
  }

  return eventList.filter((event) => isEventOnDate(event, date));
};
