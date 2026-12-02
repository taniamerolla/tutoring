// ─────────────────────────────────────────────────────────────
//  EDIT THIS FILE. Everything on the site comes from here.
// ─────────────────────────────────────────────────────────────
window.CONFIG = {
  // Set to false once your email (below) is filled in.
  // While true, a small reminder bar shows at the top of the site.
  sample: false,

  name: "Tania Merolla",
  firstName: "Tania",
  tagline: "Helping students find their voice, on the page and in front of a room",
  intro:
    "Webcam tutoring in reading, writing, spelling, public speaking and beginning acting, from a TEDx speaker, screenwriter and working actor who has spent years thinking about why some stories stick.",
  location: "Based in Las Vegas, NV. Classes by webcam, anywhere.",
  email: "contacttanianow@gmail.com",
  phone: "",                          // optional
  photo: "",                          // optional: add a file like "tania.jpg" to the folder and put its name here

  credentials: [
    "Summa Cum Laude, University of Nevada, Las Vegas",
    "TEDx speaker",
    "Former substitute teacher and Kindergarten aide",
    "Rated 5 stars by students and families"
  ],

  about: [
    "Hi! I'm Tania. I'm an actor, a screenwriter, a TEDx speaker, and someone who has spent an embarrassing amount of time thinking about how stories work and why some of them stick.",
    "I've been acting since I was eight. I graduated Summa Cum Laude (4.0) from UNLV with a degree in Communication, gave a TEDx talk along the way, and wrote my thesis on a Marvel TV show (yes, really), which I later presented at the SWPACA Summer Salon.",
    "Teaching has always run right alongside all of that. I tutored reading and writing through college and spent every spare minute volunteering in my mom's second-grade classroom. Since then I've worked as a substitute teacher and a Kindergarten aide, and spent a full year in RTI reading intervention with Kindergarteners. Every single one of those students moved on to first grade on track.",
    "These days I'm in conservatory actor training, writing screenplays, performing in theatre and sharpening my on-camera technique. By day I work full-time as a digital media buyer, which is why my classes are in the evening. Earlier times are by request only, so just ask.",
    "Reading, writing, spelling, speaking up, stepping on stage: for me it all comes back to the same thing. Helping students find their voice, on the page and in front of a room, is genuinely my whole thing."
  ],

  approach: [
    { title: "No judgment", text: "Most people just haven't had someone in their corner telling them they can do this. That's what I'm here for." },
    { title: "Real work, real hype", text: "I'll cheer you on, genuinely and embarrassingly, while we do solid work together." },
    { title: "Your way of learning", text: "Visual learner? We're watching a clip. Hands-on? We're doing examples. A session that doesn't work for you doesn't work, period." }
  ],
  closingLine: "Your voice already matters. I'm just here until you believe it too.",

  subjects: [
    { name: "Reading", detail: "Comprehension, fluency, and actually enjoying a book" },
    { name: "Writing", detail: "Essays, stories, structure, and saying what you mean" },
    { name: "Spelling", detail: "Patterns, rules, and practice that sticks" },
    { name: "Public speaking", detail: "Presentations, speeches, confidence in front of a room" },
    { name: "Beginning acting", detail: "Scene work, monologues, voice and presence" }
  ],
  grades: "For students in grades 2 and up.",

  // Real reviews from past students' families (no names shown).
  rating: "5.0",
  ratingCount: 33,
  reviews: [
    { meta: "Parent of a 3rd grader, Writing", text: "Tania was amazing with my daughter, I chose to enroll my daughter in this class because public speaking is life skill! It will help her now and set her up to succeed in so many aspects in her life!" },
    { meta: "6th grade, Reading", text: "Tania was great. Very patient and attentive. She knows her stuff!!" },
    { meta: "6th grade, Reading", text: "Absolutely amazing it's the best way I can describe" },
    { meta: "3rd grade, Reading", text: "Tania is patient and amazing." },
    { meta: "5th grade, Spelling", text: "This is so much fun like every class I love having classes with Tina" },
    { meta: "5th grade, Spelling", text: "Very good and professional and good advice" }
  ],

  // Prices for 1-on-1 classes, by length.
  prices: [
    { length: "30 min", price: "$25" },
    { length: "60 min", price: "$35" }
  ],

  // Ways to work together. Leave groupPrice as "" to show "Ask for pricing".
  formats: [
    { name: "1-on-1 classes", detail: "Just you and me, built around your reading, writing or speaking goals. Great for homework help, a big presentation or audition prep.", showPrices: true },
    { name: "Group classes", detail: "Small groups practicing together: reading circles, writing workshops, public speaking and beginning acting. Learning alongside other kids builds confidence fast.", price: "", per: "per class" }
  ],

  // Class packages. Prices include a small discount; edit to taste.
  packages: [
    { name: "Starter", classes: 4, detail: "A month of weekly classes. A good way to build a habit.", p30: "$95", p60: "$130", save30: "$5", save60: "$10" },
    { name: "Steady", classes: 8, detail: "Twice a week for a month, or weekly for two. Real momentum.", p30: "$180", p60: "$250", save30: "$20", save60: "$30" },
    { name: "Showcase", classes: 12, detail: "For a big goal: a speech, an audition, a reading level jump.", p30: "$260", p60: "$360", save30: "$40", save60: "$60" }
  ],
  packagesNote: "Packages are 1-on-1 webcam classes. Rescheduling is easy.",

  faq: [
    { q: "Where do classes happen?", a: "Over webcam, so you can join from anywhere. I'm based in Las Vegas, NV. All you need is a computer or tablet with a camera." },
    { q: "How long is a class?", a: "30 minutes ($25) or 60 minutes ($35). Thirty minutes suits younger students; an hour gives room for essays, scene work or speech practice." },
    { q: "When are you available?", a: "Evenings, Pacific Time. Earlier times are available by request only, so just ask." },
    { q: "What ages do you work with?", a: "Grades 2 and up." },
    { q: "What's the difference between 1-on-1 and group?", a: "1-on-1 classes are fully personalized. Group classes are small and social, which is great for public speaking and acting practice." },
    { q: "Can I reschedule?", a: "Yes. Just let me know ahead of time and we'll find a new slot." }
  ],

  // ── Scheduling ─────────────────────────────────────────────
  // Acuity Scheduling: paste your scheduling page link here, from
  // Acuity → Scheduling Page → Link. It looks like
  // "https://app.acuityscheduling.com/schedule.php?owner=12345678"
  // or "https://yourname.as.me/". The Book page then shows your
  // Acuity calendar, and students book and pay there.
  acuityUrl: "https://app.acuityscheduling.com/schedule.php?owner=40989515",

  // Backup request form. Shown as the main booking tool until acuityUrl
  // is filled in, then as a backup option under the calendar.
  // Students pick a time and send a request.
  // Make a free form at formspree.io and paste its ID (the part after /f/)
  // so requests land in your inbox. Without an ID, the request opens the
  // student's email app instead.
  formspreeId: "xrpqnldb",

  timezone: "Pacific Time",
  sessionLengths: [30, 60],      // minutes
  classTypes: ["1-on-1 class", "Group class"],
  daysAhead: 14,
  minNoticeHours: 12,
  // 24-hour times. Leave a day out (or empty) if you're not available.
  availability: {
    Mon: ["18:00-19:30"], Tue: ["18:00-19:30"], Wed: ["18:00-19:30"],
    Thu: ["18:00-19:30"], Fri: ["18:00-19:30"], Sat: ["18:00-19:30"], Sun: ["18:00-19:30"]
  }
};
