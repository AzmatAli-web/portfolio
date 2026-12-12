export const profile = `Azmat Ali is a BS Software Engineering student at COMSATS University Islamabad, Abbottabad Campus, Pakistan. His main direction is AI and machine learning, with hands-on full-stack web and Flutter development. Skills include React, JavaScript, Node.js, Express, MongoDB, Flutter, Dart, Firebase, Python, data analysis, and exploring RAG. Languages: English, Urdu, Pashto. He is open to remote internships, freelance projects, and collaborations. Availability, rates, graduation date, employment history, and certificates are not confirmed; visitors should ask him directly.
Projects:
CampusConnect: campus services platform with React web, Flutter student app, Node.js/Express, MongoDB, Firebase authentication. Includes announcements, events, societies, academic resources, and study planning. Source https://github.com/AzmatAli-web/campussconnect . Preview https://campussconnect-jadogj3t6-azmatalis-projects.vercel.app (may require Vercel sign-in).
CampusCart: student marketplace built with MERN. Live https://web-project-theta-gray.vercel.app/ . Source https://github.com/AzmatAli-web/web-project .
SMC Trainer / Structure Lab: interactive practice for chart structure and trading concepts. Source https://github.com/AzmatAli-web/smctrainer . This is a learning tool, not financial advice.
Mobile App Collection: Flutter/Dart mobile development interfaces and experiments. Source https://github.com/AzmatAli-web/mad-project .
IqraVerse: final-year project exploring RAG-based exam preparation; do not claim it is released or all planned features are implemented.
Contact: azmatali082003@gmail.com . GitHub https://github.com/AzmatAli-web . LinkedIn https://www.linkedin.com/in/azmat-ali-software-engineer/ .`;

export const projectLinks = [
  { label: 'CampusConnect', url: 'https://campussconnect-jadogj3t6-azmatalis-projects.vercel.app' },
  { label: 'CampusCart', url: 'https://web-project-theta-gray.vercel.app/' },
  { label: 'GitHub', url: 'https://github.com/AzmatAli-web' },
  { label: 'Email Azmat', url: 'mailto:azmatali082003@gmail.com' },
];

export function portfolioAnswer(question) {
  const q = question.toLowerCase();
  if (/campus\s*connect/.test(q)) return 'CampusConnect brings campus services into a React portal and Flutter student app, with a Node.js/Express API, MongoDB, and Firebase authentication. It includes announcements, events, societies, academic resources, and study planning. Its preview may require Vercel sign-in. Use the CampusConnect link below to explore it.';
  if (/campus\s*cart|marketplace/.test(q)) return 'CampusCart is Azmat’s student marketplace built with React, Node.js, Express, and MongoDB. Open the CampusCart link below to try the live website.';
  if (/iqra|rag/.test(q)) return 'IqraVerse is Azmat’s final-year project exploring RAG-based exam preparation. I don’t have a confirmed public release link. Email Azmat for its latest progress.';
  if (/smc|trading|structure lab/.test(q)) return 'SMC Trainer, also called Structure Lab, is an interactive learning project for practicing chart structure and trading concepts. Find it at https://github.com/AzmatAli-web/smctrainer .';
  if (/contact|email|hire|freelance|intern|available|availability|rate|salary/.test(q)) return 'Azmat is open to remote internships, freelance projects, and collaborations. Email azmatali082003@gmail.com to discuss your project, availability, or rates. His focus is AI/ML, full-stack web development, and Flutter.';
  if (/skill|stack|flutter|technology|technologies|python/.test(q)) return 'Azmat works with React, JavaScript, Node.js, Express, MongoDB, Flutter, Dart, Firebase, and Python. His main direction is AI and machine learning, alongside web and mobile development.';
  if (/educat|univers|study|studies|comsats/.test(q)) return 'Azmat is studying BS Software Engineering at COMSATS University Islamabad, Abbottabad Campus. He speaks English, Urdu, and Pashto.';
  if (/project|built|work/.test(q)) return 'Explore CampusConnect (campus services), CampusCart (student marketplace), SMC Trainer (interactive learning), and his Flutter mobile work. IqraVerse is his final-year project exploring RAG-based exam preparation. Which project interests you?';
  return 'I can help with Azmat’s skills, education, projects, and contact details. Try asking about CampusConnect or CampusCart. For details I don’t have, contact azmatali082003@gmail.com.';
}
