
// import { newsItems, type Dictionary } from "./fr.ts";

// export const en = {
//   meta: {
//     homeTitle: "EGRA International School — English international school",
//     homeDescription:
//       "English international school, from preschool to secondary. Think Global, Learn Local.",
//   },
//   nav: {
//     home: "Home",
//     school: "Our school",
//     programs: "Programs",
//     admissions: "Admissions",
//     // news: "News",
//     contact: "Contact",
//     career: "Career",
//     menu: "Menu",
//     language: "Language",
//     parentsSpace: "Parent portal",
//     enroll: "Pre-register my child",
//     schoolMenu: {
//       facilities: "Our facilities",
//       facilitiesDesc: "Modern classrooms, a library and sports areas.",
//       gallery: "Gallery",
//       galleryDesc: "School life in pictures, event after event.",
//       admissions: "Admissions",
//       admissionsDesc: "The steps to enroll your child with us.",
//       fees: "Fees",
//       feesDesc: "Discover the school fees at EIS",
//       news: "News",
//       newsDesc:
//         "Events, academics and school life: all the latest from EGRA International School.",
//       learnMore: "Discover the school where your children grow.",
//       visit: "Visit the school",
//     },
//   },
//   hero: {
//     eyebrow: "",
//     titleStart: "EGRA INTERNATIONAL SCHOOL",
//     titleHighlight: "A future without borders",
//     description:
//       "Lubumbashi's newest hub for academic excellence and global learning. Opening in September 2025, our school combines the renowned Cambridge International and International Baccalaureate Curriculum with a unique approach, fostering a dynamic and inclusive environment. We are committed to shaping future leaders through innovation, integrity, and a passion for lifelong learning.",
//     enroll: "Pre-register my child",
//     discover: "Discover the school",
//     stats: [
//       { value: "1", label: "language of instruction" },
//       { value: "3", label: "cycles, from preschool to secondary" },
//       { value: "100%", label: "attention for every student" },
//     ],
//     photoAlt: "Smiling EGRA International School student in class",
//   },
//   features: {
//     eyebrow: "Why EGRA",
//     title: "Why choose EGRA?",
//     items: [
//       {
//         title: "Quality teaching",
//         desc: "Qualified, passionate teachers committed to every student's success.",
//       },
//       {
//         title: "A caring environment",
//         desc: "A safe, modern and stimulating place to learn and thrive.",
//       },
//       {
//         title: "Diverse programs",
//         desc: "From preschool to secondary, with paths suited to every profile.",
//       },
//       {
//         title: "Personal follow-up",
//         desc: "Regular guidance to reveal each student's full potential.",
//       },
//     ],
//   },
//   bilingual: {
//     eyebrow: "Think Global, Learn Local",
//     title: "Building your children future, our ambition",
//     description:
//       "At EGRA, English is lived every day: in class, in the playground and at our events. Our students gain the fluency to study and succeed anywhere in the world, while staying proud of their culture.",
//     points: [
//       "Teaching in English from preschool",
//       "Cultural openness and African values celebrated",
//       "Preparation for international studies",
//     ],
//     photoAlt: "EGRA students and teachers in traditional outfits",
//   },
//   levels: {
//     eyebrow: "Our programs",
//     title: "A complete journey, ages 3 to 18",
//     cta: "See our programs",
//     items: [
//       {
//         name: "Kindergarten",
//         ages: "Ages 3 – 5",
//         desc: "Discovery, play and first steps in English in a warm setting.",
//       },
//       {
//         name: "Primary",
//         ages: "Ages 6 – 11",
//         desc: "Strong foundations: reading, writing, maths, science and languages.",
//       },
//       {
//         name: "Secondary",
//         ages: "Ages 12 – 18",
//         desc: "Academic rigor, critical thinking and preparation for exams and higher education.",
//       },
//     ],
//   },
//   gallery: {
//     eyebrow: "Gallery",
//     title: "Life at EGRA",
//     cta: "See the gallery",
//     alts: [
//       "EGRA students in uniform",
//       "Attentive students during a conference",
//       "Students and teachers in front of a mural",
//       "Smiling student in class",
//     ],
//   },
//   news: {
//     eyebrow: "News",
//     title: "Latest news",
//     seeAll: "See all news",
//     readMore: "Read more",
//     categories: {
//       all: "All",
//       events: "Events",
//       academic: "Academics",
//       life: "School life",
//       science: "Science",
//       technology: "Technology",
//       language: "Language",
//     },
//     items: newsItems([
//       {
//         id: "nouveau-batiment",
//         category: "events",
//         date: "2025-04-15",
//         title: "Opening of our new school building",
//         desc: "We are delighted to announce the opening of our new building, designed to offer an even more modern learning environment.",
//         body: [
//           "We proudly opened our new building in the presence of families, teachers and partners.",
//           "These new spaces include bright classrooms, a larger library and dedicated rooms for science and computing.",
//           "Thank you to everyone who made this project possible. Our students now have a setting that matches their ambitions.",
//         ],
//       },
//       {
//         id: "remise-des-prix",
//         category: "academic",
//         date: "2025-04-10",
//         title: "End-of-term awards ceremony",
//         desc: "Congratulations to all our students for their efforts and excellent results at the awards ceremony.",
//         body: [
//           "The awards ceremony celebrated students who stood out for their results, progress and commitment.",
//           "Beyond grades, we also recognised teamwork, kindness and perseverance, values at the heart of EGRA.",
//           "Well done to all award winners, and thank you to parents for their constant support.",
//         ],
//       },
//       {
//         id: "portes-ouvertes-2025",
//         category: "events",
//         date: "2025-04-05",
//         title: "Open house 2025",
//         desc: "Come and discover our school and facilities, and meet our teaching team on April 20, 2025.",
//         body: [
//           "On April 20, 2025, EGRA International School opens its doors to families who want to discover the school.",
//           "On the programme: a tour of classrooms and facilities, a meeting with the leadership team and teachers, and a presentation of our school pathway.",
//           "It is also the perfect time to ask all your questions about admissions for next school year.",
//         ],
//       },
//       {
//         id: "journee-culturelle",
//         category: "life",
//         date: "2025-03-11",
//         title: "Culture day: celebrating our roots",
//         desc: "Traditional outfits, dances and murals: students and teachers celebrated the richness of our cultures.",
//         body: [
//           "For our culture day, students and teachers wore their finest traditional outfits.",
//           "Dances, storytelling, food discoveries and a big group photo in front of the school mural made it a day full of colour.",
//           "\u201CThink Global, Learn Local\u201D: opening up to the world starts with being proud of who you are.",
//         ],
//       },
//       {
//         id: "conference-orientation",
//         category: "academic",
//         date: "2025-02-20",
//         title: "Careers and guidance conference",
//         desc: "Our secondary students met professionals to help prepare their future.",
//         body: [
//           "Professionals from many fields came to share their journeys and jobs with our secondary students.",
//           "Students asked questions about higher education, in Africa and abroad.",
//           "An inspiring meeting that helps everyone build their future plans.",
//         ],
//       },
//       {
//         id: "tournoi-sportif",
//         category: "life",
//         date: "2025-01-28",
//         title: "Inter-class sports tournament",
//         desc: "Football, relays and good spirits: a day all about fair play.",
//         body: [
//           "The inter-class tournament brought primary and secondary students together for football and relay races.",
//           "Beyond competition, the day highlighted respect, team spirit and fair play.",
//           "Congratulations to every team for their energy and enthusiasm.",
//         ],
//       },
//       {
//         id: "book-day",
//         category: "events",
//         date: "2026-11-16",
//         title: "Book launch ceremony",
//         desc: "Congratulations to all our students for their efforts and excellent results at the awards ceremony.",
//         body: [
//           "From one theme to another, from one genre to another and from one pen to another, EIS students turned to letter-writing, using their pens to delight our ears.",
//           "Discover our books in our virtual and physical library.",
//         ],
//       },
//     ]),
//   },
//   newsPage: {
//     metaTitle: "News",
//     metaDescription:
//       "Events, academics and school life: all the latest from EGRA International School.",
//     eyebrow: "The school journal",
//     title: "News",
//     subtitle: "Events, achievements and highlights of life at EGRA.",
//     featured: "Featured",
//     empty: "No news in this category yet.",
//     close: "Close",
//   },
//   schoolPage: {
//     metaTitle: "Our school",
//     metaDescription:
//       "Discover EGRA International School: our mission, values, facilities and school life in pictures.",
//     eyebrow: "Think Global, Learn Local",
//     title: "A school open to the world, proud of its roots",
//     subtitle:
//       "EGRA International School supports every child from preschool to secondary, demanding and caring environment.",
//     jump: { about: "Our project", facilities: "Facilities", gallery: "Gallery" },
//     about: {
//       eyebrow: "Our project",
//       title: "Raising global citizens, grounded in their culture",
//       paragraphs: [
//         "EGRA International School was born from one belief: every child deserves an international-standard education without losing touch with their roots.",
//         "Our students learn in English, develop critical thinking and creativity, and grow up respecting the values that bring us together.",
//       ],
//       quote: "School • Excellence • Future",
//       photoAlt: "EGRA students during a conference",
//     },
//     pillars: [
//       {
//         title: "Our mission",
//         desc: "To provide a high-quality education that reveals each student's potential and prepares them to succeed anywhere in the world.",
//       },
//       {
//         title: "Our vision",
//         desc: "To be a benchmark for international education in Africa, combining global openness and cultural pride.",
//       },
//       {
//         title: "Our commitment",
//         desc: "Personalised support, qualified teachers and ongoing dialogue with families.",
//       },
//     ],
//     values: {
//       eyebrow: "Our values",
//       title: "What guides us every day",
//       items: [
//         { title: "Excellence", desc: "Striving for our best, with rigour and perseverance." },
//         { title: "Respect", desc: "For oneself, others, cultures and the environment." },
//         { title: "Openness", desc: "Curiosity about the world, languages and ideas." },
//         { title: "Responsibility", desc: "Becoming an engaged, independent citizen." },
//       ],
//     },
//     facilities: {
//       eyebrow: "Our facilities",
//       title: "A modern setting to learn and thrive",
//       description:
//         "Spaces designed for students' well-being and success, from preschool to secondary.",
//       items: [
//         { title: "Bright classrooms", desc: "Spacious, well-equipped classes with small group sizes." },
//         {
//           title: "Library",
//           desc: "Books in English not only for the pleasure of reading but also to help our students learn to write correctly.",
//         },
//         { title: "Science lab", desc: "To experiment, observe and understand the world." },
//         { title: "Computer room", desc: "Digital skills and tools for projects." },
//         { title: "Sports areas", desc: "A field and playground to move, play and excel." },
//         { title: "Safety and health", desc: "A supervised campus and constant care for well-being." },
//       ],
//     },
//     gallery: {
//       eyebrow: "Gallery",
//       title: "School life in pictures",
//       description: "Click a photo to enlarge it.",
//       close: "Close",
//       prev: "Previous photo",
//       next: "Next photo",
//       alts: [
//         "EGRA students and teachers in traditional outfits in front of a mural",
//         "EGRA students in uniform",
//         "Attentive students during a conference",
//         "Smiling student in class",
//         "Student playing football",
//         "Student doing a science experiment",
//         "Students in the computer room",
//       ],
//     },
//   },
//   programsPage: {
//     metaTitle: "Programs",
//     metaDescription:
//       "Preschool, primary and secondary: discover EGRA International School's pathway, from age 3 to 18.",
//     eyebrow: "Our programs",
//     title: "More than just a school pathway, from nursery to graduation",
//     subtitle:
//       "Every age has its own pace: we guide your children step by step in English, towards independence and success.",
//     highlightsLabel: "Highlights",
//     subjectsLabel: "Subjects and activities",
//     cycles: [
//       {
//         id: "maternelle",
//         name: "Kindergarten",
//         ages: "Ages 3 – 5",
//         classes: "Nursery, pre-K and kindergarten",
//         intro:
//           "A gentle first step into school. Through play, songs and discovery, little ones develop their language, motor skills and confidence, in English.",
//         highlights: [
//           "Daily immersion in English",
//           "Small groups and attentive care",
//           "Artistic, musical and sensory activities",
//           "Gradual preparation for reading and writing",
//         ],
//         subjects: ["Language", "Early maths", "Discovering the world", "Arts and crafts", "Music", "ICT (Information and Communication Technology)", "Motor skills"],
//       },
//       {
//         id: "primaire",
//         name: "Primary",
//         ages: "Ages 6 – 11",
//         classes: "Grades 1 to 5",
//         intro:
//           "Strong foundations. Our students learn to read, write, count and reason, while gaining confidence speaking English and a love for science.",
//         highlights: [
//           "National curriculum with reinforced English teaching",
//           "Regular progress tracking and detailed reports",
//           "Cross-subject projects and field trips",
//           "Introduction to computing and science",
//         ],
//         subjects: ["French", "English", "Mathematics", "Science", "Individual Societies", "Computing", "Sport"],
//       },
//       {
//         id: "secondaire",
//         name: "Secondary",
//         ages: "Ages 12 – 18",
//         classes: "Middle and high school",
//         intro:
//           "Academic rigour and openness. In middle and high school, students sharpen their critical thinking, prepare for exams methodically and build their future plans.",
//         highlights: [
//           "Thorough preparation for official exams",
//           "Teaching to aim for international studies",
//           "Career guidance and meetings with professionals",
//           "Clubs, debates and competitions to excel",
//         ],
//         subjects: ["French", "English", "Mathematics", "Physics and chemistry", "Life sciences", "History and geography", "Computing", "PE"],
//       },
//     ],
//     approach: {
//       eyebrow: "Our teaching",
//       title: "How we teach",
//       items: [
//         { title: "One language, one pathway", desc: "English is the language of learning, not just a subject." },
//         { title: "Every student counts", desc: "Human-sized classes for personalised support." },
//         { title: "Learning by doing", desc: "Projects, experiments and teamwork make knowledge concrete." },
//         { title: "Hand in hand with families", desc: "Regular dialogue between school and parents." },
//       ],
//     },
//     activities: {
//       eyebrow: "Beyond the classroom",
//       title: "Extracurricular activities",
//       description: "To reveal everyone's talents and learn differently.",
//       items: ["Football and athletics", "Debate club", "Dance and culture", "Science club", "Art and drawing", "Choir", "Book club", "Computing and robotics"],
//     },
//     cta: "Enroll my child",
//   },
//   admissionsPage: {
//     metaTitle: "Admissions",
//     metaDescription:
//       "How to enroll your child at EGRA International School: steps, required documents and frequently asked questions.",
//     eyebrow: "Admissions",
//     title: "Join the EGRA family",
//     subtitle:
//       "Enrolling your child is simple. Our team supports you from the first contact until the first day of school.",
//     open: "Enrollment is open",
//     stepsEyebrow: "The steps",
//     stepsTitle: "Enrollment in 4 steps",
//     steps: [
//       { title: "Get in touch", desc: "Fill in the online pre-registration form or visit us at the school." },
//       { title: "Visit and interview", desc: "We welcome you and your child to tour the school and get to know each other." },
//       { title: "Assessment", desc: "Depending on the level, a short placement test helps us prepare your child's arrival." },
//       { title: "Final enrollment", desc: "Submit the complete file and confirm enrollment. Welcome to EGRA!" },
//     ],
//     docsEyebrow: "The file",
//     docsTitle: "Required documents",
//     docs: [
//       "Child's birth certificate",
//       "School reports from the previous and current year",
//       "Certificate of attendance or leaving certificate from the previous school",
//       "Up-to-date vaccination record",
//       "4 recent passport photos",
//       "Copy of the parents' or guardian's ID",
//     ],
//     docsNote: "The list may vary by level. Our office will confirm the documents you need.",
//     faqEyebrow: "FAQ",
//     faqTitle: "Have questions?",
//     faq: [
//       { q: "My child doesn't speak English. Can they enroll?", a: "Yes. Our teachers support new students so they progress quickly, whatever their starting level." },
//       { q: "Can my child join during the school year?", a: "Yes, subject to available places. Contact us to check availability in the class you want." },
//       { q: "How can I find out about tuition fees?", a: "Fees depend on the level. They are shared with you when you contact us or visit the school." },
//       { q: "How can I follow my child's progress?", a: "Once enrolled, you get access to the parent portal to follow grades, absences and school news." },
//     ],
//     ctaTitle: "Ready to start?",
//     ctaDesc: "Send us a pre-registration request and we will get back to you quickly.",
//     ctaButton: "Pre-register now",
//     ctaPrograms: "See our programs",
//   },
//   cta: {
//     title: "Give your child an education without borders",
//     description:
//       "Pre-registration is open. Our team will guide you through every step.",
//     enroll: "Pre-register my child",
//     contact: "Contact us",
//   },
//   footer: {
//     motto: "Feel the difference in a school where your child is not just a learner, but a member of our family.",
//     explore: "Explore",
//     families: "Families",
//     rights: "All rights reserved.",
//   },
//   contactPage: {
//     metaTitle: "Contact and pre-registration",
//     metaDescription:
//       "Get in touch with EGRA International School or send a pre-registration request for your child.",
//     eyebrow: "Contact",
//     title: "Let's talk about your child's future",
//     subtitle:
//       "A question, a visit, a pre-registration? Write to us: our team will get back to you quickly.",
//     info: {
//       title: "Contact details",
//       address: "Address",
//       addressValue: "Coin boulevard Katumbi et contournement, Plateau Karavia",
//       phone: "Phone",
//       email: "Email",
//       hours: "Office hours",
//       hoursValue: "Monday to Friday, 7:30am – 5:00pm",
//       parentsTitle: "Already an EGRA parent?",
//       parentsDesc: "Find grades, attendance and school news in your parents area.",
//     },
//     form: {
//       tabs: { preinscription: "Pre-registration", message: "Message" },
//       intro: {
//         preinscription: "Fill in this form and we will contact you to arrange a visit.",
//         message: "Ask us your question and we will reply as soon as possible.",
//       },
//       parentName: "Parent or guardian name",
//       parentNamePlaceholder: "Israel Besa",
//       email: "Email",
//       emailPlaceholder: "example@gmail.com",
//       phone: "Phone",
//       phonePlaceholder: "+221 77 123 45 67",
//       childName: "Child's name",
//       childNamePlaceholder: "Banza Monga",
//       level: "Desired level",
//       levelPlaceholder: "Choose a level",
//       levels: { maternelle: "Kindergarten", primaire: "Primary", secondaire: "Secondary" },
//       message: "Message",
//       messageOptional: "Message (optional)",
//       messagePlaceholder: "Desired class, questions, availability for a visit…",
//       submit: { preinscription: "Send my pre-registration", message: "Send my message" },
//       sending: "Sending…",
//       privacy: "Your information is only used to answer your request.",
//       errors: {
//         parentNameRequired: "Please enter your name.",
//         parentNameTooLong: "This name is too long.",
//         emailInvalid: "Please enter a valid email address.",
//         phoneInvalid: "Please enter a valid phone number.",
//         childNameRequired: "Please enter the child's name.",
//         childNameTooLong: "This name is too long.",
//         levelRequired: "Please choose a level.",
//         messageRequired: "Please write your message.",
//         messageTooLong: "This message is too long (2000 characters max).",
//         tooMany: "You have sent several requests recently. Please try again later.",
//         generic: "Sending failed. Check your connection and try again.",
//       },
//       success: {
//         title: "Thank you, your request has been sent!",
//         desc: "Our team will contact you very soon by phone or email.",
//         again: "Send another request",
//       },
//     },
//   },

//   careerPage: {
//     metaTitle: "Career at EGRA International School",
//     metaDescription: "Apply at EGRA International School",
//     eyebrow: "Career",
//     title: "Want to be part of EGRA International School's family?",
//     subtitle:
//       "Apply in one click, submit your CV and cover letter and there you go!",
//     form: {
//       error: {
//         fullname: "Name required",
//         email: "Invalid mail",
//         phone: "Phone required",
//         position: "Position required",
//         idType: "ID card required",
//         idNumber: "ID card number required",
//         profileFr: "Short professional resume (FR) must be at least 20 characters",
//         profileEn: "Short professional resume (EN) must be at least 20 characters",
//         profilePhoto: "Profile photo required",
//         profilePhotoType: "Profile photo must be an image",
//         profilePhotoSize: "Profile photo too large (max 2 MB)",
//         CvFileSize: "CV too large (max 5 MB)",
//         cvRequired: "CV required",
//       },
//       wizard: {
//         profile: "Profile",
//         documents: "Documents",
//         submit: "Submit",
//         identity: "Identity",
//         professional: "Professional",
//         personal: "Personal",
//         identityCard: "Identity card",
//         cv: "CV",
//         coverLetter: "Cover letter",
//         fullname: "Full name",
//         email: "Email",
//         phone: "Phone",
//         idType: "ID card type",
//         idNumber: "ID card number",
//         position: "Position applied for",
//         jobNumber: "Code of the job",
//         resumeProfessionalFr: "Short professional resume (FR)",
//         resumeProfessionalEn: "Short professional resume (EN)",
//         photo: "Profile photo",
//         cvFile: "CV file",
//         coverLetterFile: "Cover letter file",
//         message: "Message (optional)",
//         previous: "Previous",
//         next: "Next",
//         politic:
//           "By clicking on 'Submit', you confirm that the information provided is accurate and that you have read and accepted our privacy policy.",
//       },
//       howtoapply: {
//         how: "How to apply",
//         fillCredentials: "Fill in your credentials",
//         credentialDetails: "full name, valid email and reachable phone number",
//       },
//     },
//     offers: {
//       openOffers: "Open offers",
//       closedOffers: "Closed offers",
//     },
//   },

//   feesPage: {
//     metaTitle: "School fees",
//     metaDescription:
//       "To get more information on the school fees, take a look at our school fees below",
//     eyebrow: "School Fees",
//     title: "School Fees",
//     subtitle:
//       "To get more information on the school fees, take a look at our school fees below",
//   },

//   jobsPage: {
//     metaTitle: "Job Openings",
//     metaDescription:
//       "Browse the list of job openings available at our school and apply online.",
//     eyebrow: "Join us",
//     title: "Job Openings",
//     subtitle:
//       "Explore all our career opportunities and apply directly online.",
//   },
// } satisfies Dictionary;


















export const NEWS_CATEGORIES = ["events", "academic", "life", "technology", "language", "science"] as const;
export type NewsCategory = (typeof NEWS_CATEGORIES)[number];

export type NewsItem = {
  /** Stable id shared by both languages (used for the article anchor). */
  id: string;
  category: NewsCategory;
  /** Calendar day, YYYY-MM-DD. */
  date: string;
  title: string;
  desc: string;
  body: string[];
};

// Typed identity helper so `category` stays a literal union, not `string`.
export function newsItems(items: NewsItem[]): NewsItem[] {
  return items;
}

// French is the reference dictionary: its shape defines `Dictionary`.
export const fr = {
  meta: {
    homeTitle: "EGRA International School — École internationale",
    homeDescription:
      "École internationale d'enseignement en anglais, du préscolaire au secondaire. Think Global, Learn Local.",
  },
  nav: {
    home: "Accueil",
    school: "L'école",
    programs: "Nos formations",
    admissions: "Admissions",
    // news: "Actualités",
    contact: "Contact",
    career: "Carrière",
    menu: "Menu",
    language: "Langue",
    parentsSpace: "Espace parents",
    enroll: "Pré-inscrire mon enfant",
    schoolMenu: {
      facilities: "Nos installations",
      facilitiesDesc: "Des salles modernes, une bibliothèque et des espaces sportifs.",
      gallery: "Galerie",
      galleryDesc: "La vie de l'école en images, au fil des événements.",
      admissions: "Admissions",
      admissionsDesc: "Les étapes pour inscrire votre enfant chez nous.",
      fees: "Frais",
      feesDesc: "Découvrez la liste de nos frais scolaires",
      news: "Actualités",
      newsDesc: "Découvrez toute notre actualité scolaire sur notre plateforme",
      learnMore: "Découvrez l'école qui fait grandir vos enfants.",
      visit: "Visiter l'école",
    },
  },
  hero: {
    eyebrow: "",
    titleStart: "EGRA INTERNATIONAL SCHOOL",
    titleHighlight: "Un avenir sans frontières",
    description:
      "Le nouveau centre d'excellence académique et d'apprentissage global de Lubumbashi. Ouvrant ses portes en septembre 2025, notre école allie le prestigieux programme international de Cambridge et le Baccalauréat International à une approche unique, favorisant un environnement dynamique et inclusif. Nous nous engageons à former les leaders de demain grâce à l'innovation, l'intégrité et la passion pour l'apprentissage tout au long de la vie.",
    enroll: "Pré-inscrire mon enfant",
    discover: "Découvrir l'école",
    stats: [
      { value: "1", label: "langue d'enseignement" },
      { value: "3", label: "cycles, du préscolaire au secondaire" },
      { value: "100%", label: "d'attention à chaque élève" },
    ],
    photoAlt: "Élève souriante d'EGRA International School en classe",
  },
  features: {
    eyebrow: "Nos atouts",
    title: "Pourquoi choisir EGRA ?",
    items: [
      {
        title: "Un enseignement de qualité",
        desc: "Des enseignants qualifiés et passionnés, engagés pour la réussite de chaque élève.",
      },
      {
        title: "Un environnement bienveillant",
        desc: "Un cadre sûr, moderne et stimulant pour apprendre et s'épanouir.",
      },
      {
        title: "Des formations variées",
        desc: "Du préscolaire au secondaire, avec des parcours adaptés à chaque profil.",
      },
      {
        title: "Un suivi personnalisé",
        desc: "Un accompagnement régulier pour révéler le potentiel de chaque élève.",
      },
    ],
  },
  bilingual: {
    eyebrow: "Think Global, Learn Local",
    title: "Construire le futur de vos enfants, notre ambition",
    description:
      "Au sein de EGRA INTERNATIONAL SCHOOL, l'anglais se vit au quotidien : en classe, dans la cour et lors de nos événements. Nos élèves gagnent l'aisance nécessaire pour étudier et réussir partout dans le monde, tout en restant fiers de leur culture.",
    points: [
      "Enseignement en anglais dès le préscolaire",
      "Ouverture culturelle et valeurs africaines célébrées",
      "Préparation aux études internationales",
    ],
    photoAlt: "Élèves et enseignantes d'EGRA en tenue traditionnelle",
  },
  levels: {
    eyebrow: "Nos formations",
    title: "Un parcours complet, de 3 à 18 ans",
    cta: "Voir nos formations",
    items: [
      {
        name: "Préscolaire",
        ages: "3 – 5 ans",
        desc: "Éveil, jeu et premiers pas en anglais dans un cadre chaleureux.",
      },
      {
        name: "Primaire",
        ages: "6 – 11 ans",
        desc: "Les fondamentaux solides : lecture, écriture, calcul, sciences et langues.",
      },
      {
        name: "Secondaire",
        ages: "12 – 18 ans",
        desc: "Exigence académique, esprit critique et préparation aux examens et aux études supérieures.",
      },
    ],
  },
  gallery: {
    eyebrow: "Galerie",
    title: "La vie à EGRA",
    cta: "Voir la galerie",
    alts: [
      "Élèves d'EGRA en uniforme",
      "Élèves attentives lors d'une conférence",
      "Groupe d'élèves et d'enseignantes devant une fresque",
      "Élève souriante en classe",
    ],
  },
  news: {
    eyebrow: "Actualités",
    title: "Les dernières nouvelles",
    seeAll: "Voir toutes les actualités",
    readMore: "Lire la suite",
    categories: {
      all: "Tout",
      events: "Événements",
      academic: "Vie académique",
      life: "Vie scolaire",
      science: "Science",
      technology: "Technologie",
      language: "Langue",
    },
    items: newsItems([
      {
        id: "nouveau-batiment",
        category: "events",
        date: "2025-04-15",
        title: "Inauguration du nouveau bâtiment scolaire",
        desc: "Nous sommes ravis d'annoncer l'ouverture de notre nouveau bâtiment, conçu pour offrir un environnement d'apprentissage encore plus moderne.",
        body: [
          "C'est avec une grande fierté que nous avons inauguré notre nouveau bâtiment en présence des familles, des enseignants et de nos partenaires.",
          "Ces nouveaux espaces accueillent des salles de classe lumineuses, une bibliothèque agrandie et des salles spécialisées pour les sciences et l'informatique.",
          "Merci à toutes celles et ceux qui ont rendu ce projet possible. Nos élèves disposent désormais d'un cadre à la hauteur de leurs ambitions.",
        ],
      },
      {
        id: "remise-des-prix",
        category: "academic",
        date: "2025-04-10",
        title: "Remise des prix du trimestre",
        desc: "Félicitations à tous nos élèves pour leurs efforts et leurs excellents résultats lors de la cérémonie de remise des prix.",
        body: [
          "La cérémonie de remise des prix a récompensé les élèves qui se sont distingués par leurs résultats, leurs progrès et leur engagement.",
          "Au-delà des notes, nous avons aussi salué l'esprit d'équipe, l'entraide et la persévérance, des valeurs au cœur du projet EGRA.",
          "Bravo à tous les lauréats, et merci aux parents pour leur soutien constant.",
        ],
      },
      {
        id: "portes-ouvertes-2025",
        category: "events",
        date: "2025-04-05",
        title: "Portes ouvertes 2025",
        desc: "Venez découvrir notre établissement, nos infrastructures et rencontrer notre équipe pédagogique le 20 avril 2025.",
        body: [
          "Le 20 avril 2025, EGRA International School ouvre ses portes aux familles qui souhaitent découvrir l'école.",
          "Au programme : visite des classes et des installations, rencontre avec la direction et les enseignants, et présentation de notre parcours scolaire.",
          "C'est aussi l'occasion de poser toutes vos questions sur les admissions pour la prochaine rentrée.",
        ],
      },
      {
        id: "journee-culturelle",
        category: "life",
        date: "2025-03-11",
        title: "Journée culturelle : nos racines à l'honneur",
        desc: "Tenues traditionnelles, danses et fresques : élèves et enseignants ont célébré la richesse de nos cultures.",
        body: [
          "Pour notre journée culturelle, élèves et enseignants ont revêtu leurs plus belles tenues traditionnelles.",
          "Danses, contes, découvertes culinaires et une grande photo de groupe devant la fresque de l'école ont rythmé cette journée pleine de couleurs.",
          "« Think Global, Learn Local » : s'ouvrir au monde commence par être fier de qui l'on est.",
        ],
      },
      {
        id: "conference-orientation",
        category: "academic",
        date: "2025-02-20",
        title: "Conférence sur l'orientation et les métiers",
        desc: "Nos élèves du secondaire ont échangé avec des professionnels pour préparer leur avenir.",
        body: [
          "Des professionnels de divers horizons sont venus présenter leur parcours et leur métier à nos élèves du secondaire.",
          "Les élèves ont pu poser leurs questions sur les études supérieures, en Afrique comme à l'international.",
          "Une rencontre inspirante qui aide chacun à construire son projet d'avenir.",
        ],
      },
      {
        id: "tournoi-sportif",
        category: "life",
        date: "2025-01-28",
        title: "Tournoi sportif inter-classes",
        desc: "Football, relais et bonne humeur : une journée placée sous le signe du fair-play.",
        body: [
          "Le tournoi inter-classes a réuni les élèves du primaire et du secondaire autour du football et des courses de relais.",
          "Au-delà de la compétition, cette journée a mis en avant le respect, l'esprit d'équipe et le fair-play.",
          "Félicitations à toutes les équipes pour leur énergie et leur bonne humeur.",
        ],
      },
      {
        id: "book-day",
        category: "events",
        date: "2026-11-16",
        title: "Cérémonie de vernissage",
        desc: "Félicitations à tous nos élèves pour leurs efforts et leurs excellents résultats lors de la cérémonie de remise des prix.",
        body: [
          "D'un thème à un autre, d'un genre à un autre et d'une plume à une autre, les élèves de EIS se sont mis à l'épistolaire, usé leur plume afin d'égayer nos oreilles.",
          "Découvrez nos livres dans notre bibliothèque virtuelle et physique.",
        ],
      },
    ]),
  },
  newsPage: {
    metaTitle: "Actualités",
    metaDescription:
      "Événements, vie académique et vie scolaire : toutes les nouvelles d'EGRA International School.",
    eyebrow: "Le journal de l'école",
    title: "Actualités",
    subtitle: "Événements, réussites et moments forts de la vie à EGRA.",
    featured: "À la une",
    empty: "Aucune actualité dans cette catégorie pour le moment.",
    close: "Fermer",
  },
  schoolPage: {
    metaTitle: "L'école",
    metaDescription:
      "Découvrez EGRA International School : notre mission, nos valeurs, nos installations et la vie de l'école en images.",
    eyebrow: "Think Global, Learn Local",
    title: "Une école ouverte sur le monde, fière de ses racines",
    subtitle:
      "EGRA International School accompagne chaque enfant du préscolaire au secondaire, dans un cadre exigeant et bienveillant.",
    jump: { about: "Notre projet", facilities: "Installations", gallery: "Galerie" },
    about: {
      eyebrow: "Notre projet",
      title: "Former des citoyens du monde, ancrés dans leur culture",
      paragraphs: [
        "EGRA International School est née d'une conviction : chaque enfant mérite une éducation de niveau international, sans perdre le lien avec ses racines.",
        "Nos élèves apprennent en anglais, développent leur esprit critique et leur créativité, et grandissent dans le respect des valeurs qui nous rassemblent.",
      ],
      quote: "École • Excellence • Avenir",
      photoAlt: "Élèves d'EGRA lors d'une conférence",
    },
    pillars: [
      {
        title: "Notre mission",
        desc: "Offrir une éducation de qualité qui révèle le potentiel de chaque élève et le prépare à réussir partout dans le monde.",
      },
      {
        title: "Notre vision",
        desc: "Être une référence de l'éducation internationale en Afrique, alliant ouverture sur le monde et fierté culturelle.",
      },
      {
        title: "Notre engagement",
        desc: "Un suivi personnalisé, des enseignants qualifiés et un dialogue permanent avec les familles.",
      },
    ],
    values: {
      eyebrow: "Nos valeurs",
      title: "Ce qui nous guide chaque jour",
      items: [
        { title: "Excellence", desc: "Viser le meilleur de soi, avec rigueur et persévérance." },
        { title: "Respect", desc: "Envers soi, les autres, les cultures et l'environnement." },
        { title: "Ouverture", desc: "La curiosité pour le monde, les langues et les idées." },
        { title: "Responsabilité", desc: "Devenir un citoyen engagé et autonome." },
      ],
    },
    facilities: {
      eyebrow: "Nos installations",
      title: "Un cadre moderne pour apprendre et s'épanouir",
      description:
        "Des espaces pensés pour le bien-être et la réussite des élèves, du préscolaire au secondaire.",
      items: [
        { title: "Salles de classe lumineuses", desc: "Des classes spacieuses et équipées, à effectifs maîtrisés." },
        {
          title: "Bibliothèque",
          desc: "Des livres en anglais non seulement pour le plaisir de lire mais également pour aider nos élèves à apprendre à écrire correctement.",
        },
        { title: "Laboratoire de sciences", desc: "Pour expérimenter, observer et comprendre le monde." },
        { title: "Salle informatique", desc: "Initiation au numérique et outils pour les projets." },
        { title: "Espaces sportifs", desc: "Terrain et cour pour bouger, jouer et se dépasser." },
        { title: "Sécurité et santé", desc: "Un campus surveillé et une attention constante au bien-être." },
      ],
    },
    gallery: {
      eyebrow: "Galerie",
      title: "La vie de l'école en images",
      description: "Cliquez sur une photo pour l'agrandir.",
      close: "Fermer",
      prev: "Photo précédente",
      next: "Photo suivante",
      alts: [
        "Élèves et enseignantes d'EGRA en tenue traditionnelle devant une fresque",
        "Élèves d'EGRA en uniforme",
        "Élèves attentives lors d'une conférence",
        "Élève souriante en classe",
        "Élève jouant au football",
        "Élève réalisant une expérience de sciences",
        "Élèves en salle informatique",
      ],
    },
  },
  programsPage: {
    metaTitle: "Nos formations",
    metaDescription:
      "Préscolaire, primaire et secondaire : découvrez le parcours scolaire d'EGRA International School, de 3 à 18 ans.",
    eyebrow: "Nos formations",
    title: "Plus qu'un simple parcours scolaire, de la petite section au baccalauréat",
    subtitle:
      "À chaque âge son rythme : nous accompagnons vos enfants pas à pas, en anglais, vers l'autonomie et la réussite.",
    highlightsLabel: "Les points forts",
    subjectsLabel: "Matières et activités",
    cycles: [
      {
        id: "maternelle",
        name: "Maternelle",
        ages: "3 – 5 ans",
        classes: "Petite, moyenne et grande section",
        intro:
          "Un premier pas à l'école tout en douceur. Par le jeu, le chant et la découverte, les tout-petits développent leur langage, leur motricité et leur confiance en eux, en anglais.",
        highlights: [
          "Immersion en anglais au quotidien",
          "Petits effectifs et accompagnement attentif",
          "Éveil artistique, musical et sensoriel",
          "Préparation progressive à la lecture et à l'écriture",
        ],
        subjects: ["Langage", "Éveil mathématique", "Découverte du monde", "Arts plastiques", "Musique", "TIC (Technologies de l'information et de la communication)", "Motricité"],
      },
      {
        id: "primaire",
        name: "Primaire",
        ages: "6 – 11 ans",
        classes: "Du CP au CM2",
        intro:
          "Les fondamentaux, solidement construits. Nos élèves apprennent à lire, écrire, compter et raisonner, tout en gagnant en aisance à l'oral en anglais et en curiosité scientifique.",
        highlights: [
          "Programme national enrichi d'un enseignement renforcé en anglais",
          "Suivi régulier des acquis et bulletins détaillés",
          "Projets interdisciplinaires et sorties pédagogiques",
          "Initiation au numérique et aux sciences",
        ],
        subjects: ["Français", "Anglais", "Mathématiques", "Sciences", "Histoire-géographie", "Éducation civique", "Informatique", "Sport"],
      },
      {
        id: "secondaire",
        name: "Secondaire",
        ages: "12 – 18 ans",
        classes: "Collège et lycée",
        intro:
          "Exigence académique et ouverture. Au collège puis au lycée, nos élèves développent leur esprit critique, préparent leurs examens avec méthode et construisent leur projet d'orientation.",
        highlights: [
          "Préparation rigoureuse aux examens officiels",
          "Enseignement visant les études internationales",
          "Accompagnement à l'orientation et rencontres avec des professionnels",
          "Clubs, débats et compétitions pour se dépasser",
        ],
        subjects: ["Français", "Anglais", "Mathématiques", "Physique-chimie", "SVT", "Histoire-géographie", "Informatique", "EPS"],
      },
    ],
    approach: {
      eyebrow: "Notre pédagogie",
      title: "Comment nous enseignons",
      items: [
        { title: "Une seule langue, un seul parcours", desc: "L'anglais est la langue d'apprentissage au sein de notre établissement scolaire, et non une simple matière." },
        { title: "Chaque élève compte", desc: "Des classes à taille humaine pour un suivi personnalisé." },
        { title: "Apprendre en faisant", desc: "Projets, expériences et travail en équipe rendent les savoirs concrets." },
        { title: "Main dans la main avec les familles", desc: "Un dialogue régulier entre l'école et les parents." },
      ],
    },
    activities: {
      eyebrow: "Au-delà de la classe",
      title: "Activités parascolaires",
      description: "Pour révéler les talents de chacun et apprendre autrement.",
      items: ["Football et athlétisme", "Club de débat", "Danse et culture", "Club scientifique", "Art et dessin", "Chorale", "Club de lecture", "Informatique et robotique"],
    },
    cta: "Inscrire mon enfant",
  },
  admissionsPage: {
    metaTitle: "Admissions",
    metaDescription:
      "Comment inscrire votre enfant à EGRA International School : étapes, documents à fournir et questions fréquentes.",
    eyebrow: "Admissions",
    title: "Rejoindre la famille EGRA",
    subtitle:
      "Inscrire votre enfant est simple. Notre équipe vous accompagne de la première prise de contact jusqu'à la rentrée.",
    open: "Les inscriptions sont ouvertes",
    stepsEyebrow: "Les étapes",
    stepsTitle: "L'inscription en 4 étapes",
    steps: [
      { title: "Prise de contact", desc: "Remplissez le formulaire de pré-inscription en ligne ou passez nous voir à l'école." },
      { title: "Visite et entretien", desc: "Nous vous recevons avec votre enfant pour visiter l'école et faire connaissance." },
      { title: "Évaluation", desc: "Selon le niveau, un court test de positionnement aide à préparer l'accueil de votre enfant." },
      { title: "Inscription définitive", desc: "Vous déposez le dossier complet et confirmez l'inscription. Bienvenue chez EGRA !" },
    ],
    docsEyebrow: "Le dossier",
    docsTitle: "Documents à fournir",
    docs: [
      "Extrait d'acte de naissance de l'enfant",
      "Bulletins scolaires de l'année précédente et de l'année en cours",
      "Certificat de scolarité ou de radiation de l'ancien établissement",
      "Carnet de vaccination à jour",
      "4 photos d'identité récentes",
      "Copie de la pièce d'identité des parents ou du tuteur",
    ],
    docsNote: "La liste peut varier selon le niveau. Notre secrétariat vous confirmera les pièces nécessaires.",
    faqEyebrow: "Questions fréquentes",
    faqTitle: "Vous vous posez des questions ?",
    faq: [
      { q: "Mon enfant ne parle pas anglais. Peut-il s'inscrire ?", a: "Oui. Nos enseignants accompagnent les nouveaux élèves pour qu'ils progressent rapidement, quel que soit leur niveau de départ." },
      { q: "Peut-on inscrire un enfant en cours d'année ?", a: "Oui, dans la limite des places disponibles. Contactez-nous pour connaître les disponibilités dans la classe souhaitée." },
      { q: "Comment connaître les frais de scolarité ?", a: "Les frais dépendent du niveau. Ils vous sont communiqués lors de la prise de contact ou de la visite de l'école." },
      { q: "Comment suivre la scolarité de mon enfant ?", a: "Une fois inscrit, vous recevez un accès à l'espace parents pour suivre les notes, les absences et les informations de l'école." },
    ],
    ctaTitle: "Prêt à commencer ?",
    ctaDesc: "Envoyez-nous une demande de pré-inscription : nous vous recontactons rapidement.",
    ctaButton: "Faire une pré-inscription",
    ctaPrograms: "Voir nos formations",
  },
  cta: {
    title: "Offrez à votre enfant une éducation sans frontières",
    description:
      "Les pré-inscriptions sont ouvertes. Notre équipe vous accompagne à chaque étape.",
    enroll: "Pré-inscrire mon enfant",
    contact: "Nous contacter",
  },
  footer: {
    motto: "Découvrez la différence dans une école où votre enfant n'est pas juste un élève, mais un membre de la famille EGRA.",
    explore: "Explorer",
    families: "Familles",
    rights: "Tous droits réservés.",
  },
  contactPage: {
    metaTitle: "Contact et pré-inscription",
    metaDescription:
      "Contactez EGRA International School ou envoyez une demande de pré-inscription pour votre enfant.",
    eyebrow: "Contact",
    title: "Parlons de l'avenir de votre enfant",
    subtitle:
      "Une question, une visite, une pré-inscription ? Écrivez-nous : notre équipe vous répond rapidement.",
    info: {
      title: "Nos coordonnées",
      address: "Adresse",
      addressValue: "Coin boulevard Katumbi et contournement, Plateau Karavia",
      phone: "Téléphone",
      email: "E-mail",
      hours: "Horaires du secrétariat",
      hoursValue: "Du lundi au vendredi, 7h30 – 17h00",
      parentsTitle: "Déjà parent chez EGRA ?",
      parentsDesc: "Retrouvez les notes, absences et informations de l'école dans votre espace parents.",
    },
    form: {
      tabs: { preinscription: "Pré-inscription", message: "Message" },
      intro: {
        preinscription: "Remplissez ce formulaire : nous vous recontactons pour organiser une visite.",
        message: "Posez-nous votre question, nous vous répondons dans les meilleurs délais.",
      },
      parentName: "Nom du parent ou tuteur",
      parentNamePlaceholder: "Israel Besa",
      email: "E-mail",
      emailPlaceholder: "exemple@gmail.com",
      phone: "Téléphone",
      phonePlaceholder: "+221 77 123 45 67",
      childName: "Nom de l'enfant",
      childNamePlaceholder: "Banza Monga",
      level: "Cycle souhaité",
      levelPlaceholder: "Choisir un cycle",
      levels: { maternelle: "Préscolaire", primaire: "Primaire", secondaire: "Secondaire" },
      message: "Message",
      messageOptional: "Message (facultatif)",
      messagePlaceholder: "Classe souhaitée, questions, disponibilités pour une visite…",
      submit: { preinscription: "Envoyer ma pré-inscription", message: "Envoyer mon message" },
      sending: "Envoi en cours…",
      privacy: "Vos informations sont utilisées uniquement pour répondre à votre demande.",
      errors: {
        parentNameRequired: "Indiquez votre nom.",
        parentNameTooLong: "Ce nom est trop long.",
        emailInvalid: "Indiquez une adresse e-mail valide.",
        phoneInvalid: "Indiquez un numéro de téléphone valide.",
        childNameRequired: "Indiquez le nom de l'enfant.",
        childNameTooLong: "Ce nom est trop long.",
        levelRequired: "Choisissez un cycle.",
        messageRequired: "Écrivez votre message.",
        messageTooLong: "Ce message est trop long (2000 caractères maximum).",
        tooMany: "Vous avez envoyé plusieurs demandes récemment. Réessayez plus tard.",
        generic: "L'envoi a échoué. Vérifiez votre connexion et réessayez.",
      },
      success: {
        title: "Merci, votre demande est bien envoyée !",
        desc: "Notre équipe vous recontactera très rapidement par téléphone ou par e-mail.",
        again: "Envoyer une autre demande",
      },
    },
  },

  careerPage: {
    metaTitle: "Carrière au sein d'EGRA International School",
    metaDescription: "Postuler chez EGRA International School",
    eyebrow: "Carrière",
    title: "Envie de faire partie de la famille EGRA International School ?",
    subtitle:
      "Postulez en un clic, déposez votre CV et votre lettre de motivation, et c'est parti !",
    form: {
      error: {
        fullname: "Nom requis",
        email: "E-mail invalide",
        phone: "Téléphone requis",
        position: "Poste requis",
        idType: "Carte d'identité requise",
        idNumber: "Numéro de la carte d'identité requis",
        profileFr: "Le résumé professionnel (FR) doit contenir au moins 20 caractères",
        profileEn: "Le résumé professionnel (EN) doit contenir au moins 20 caractères",
        profilePhoto: "Photo de profil requise",
        profilePhotoType: "La photo de profil doit être de type image",
        profilePhotoSize: "Photo de profil trop volumineuse (max 2 Mo)",
        CvFileSize: "CV trop volumineux (max 5 Mo)",
        cvRequired: "CV requis",
      },
      wizard: {
        profile: "Profil",
        documents: "Documents",
        submit: "Soumettre",
        identity: "Identité",
        professional: "Professionnel",
        personal: "Personnel",
        identityCard: "Carte d'identité",
        cv: "CV",
        coverLetter: "Lettre de motivation",
        fullname: "Nom complet",
        email: "E-mail",
        phone: "Téléphone",
        idType: "Type de carte d'identité",
        idNumber: "Numéro de carte d'identité",
        position: "Poste recherché",
        jobNumber: "Numéro de l'offre d'emploi",
        resumeProfessionalFr: "Résumé professionnel en français",
        resumeProfessionalEn: "Résumé professionnel en anglais",
        photo: "Photo de profil",
        cvFile: "Fichier CV",
        coverLetterFile: "Fichier de la lettre de motivation",
        message: "Message (facultatif)",
        previous: "Précédent",
        next: "Suivant",
        politic:
          "En cliquant sur « Soumettre », vous confirmez que les informations fournies sont exactes et que vous avez lu et accepté notre politique de confidentialité.",
      },
      howtoapply: {
        how: "Comment postuler",
        fillCredentials: "Renseignez vos coordonnées",
        credentialDetails: "nom complet, e-mail valide et numéro de téléphone joignable",
      },
    },
    offers: {
      openOffers: "Offres en cours",
      closedOffers: "Offres clôturées",
    },
  },

  feesPage: {
    metaTitle: "Frais scolaires",
    metaDescription:
      "Pour plus d'informations sur les frais scolaires, consultez la liste de nos frais ci-dessous",
    eyebrow: "Frais scolaires",
    title: "Frais scolaires",
    subtitle:
      "Pour plus d'informations sur les frais scolaires, consultez la liste de nos frais ci-dessous",
  },

  jobsPage: {
    metaTitle: "Offres d'emploi",
    metaDescription:
      "Découvrez la liste des offres d'emploi disponibles au sein de notre établissement et postulez en ligne.",
    eyebrow: "Rejoignez-nous",
    title: "Offres d'emploi",
    subtitle:
      "Découvrez toutes nos opportunités de carrière et postulez directement en ligne.",
  },
};

export type Dictionary = typeof fr;