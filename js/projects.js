/* ==========================================================================
   PROJECTS & PROFILE CONFIGURATION
   Add new projects to PROJECTS_DATA or update social links in PROFILE_CONFIG.
   ========================================================================== */

const PROFILE_CONFIG = {
  githubUrl: 'https://github.com/rakeshbarik123',
  email: 'barikrakesh310@gmail.com',
  resumePath: 'assets/documents/resume.pdf',
  resumeDownloadName: 'Rakesh_Barik_Resume.pdf'
};

const PROJECTS_DATA = [
  {
    id: 'alltools',
    title: 'AllTools',
    category: 'Web Application / Productivity Tools',
    status: 'Live Web App',
    description:
      'A browser-based utility suite that brings together everyday digital tools into a single responsive, accessible interface built with HTML5, CSS3, and Vanilla JavaScript.',
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    liveUrl: 'https://rakeshbarik123.github.io/AllTools/',
    repoUrl: '', // Add your GitHub repository URL here when ready
    image: 'assets/images/project-alltools.png',
    imageAlt: 'Screenshot of AllTools web utility platform',
    mockupType: 'alltools'
  },
  {
    id: 'smartcalc-pro',
    title: 'SmartCalc Pro',
    category: 'Web Application / Calculator',
    status: 'Live Web App',
    description:
      'A responsive web calculator engineered for quick, accurate mathematical calculations through a clean, distraction-free interface built with HTML5, CSS3, and Vanilla JavaScript.',
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    liveUrl: 'https://rakeshbarik123.github.io/SmartCalcPro/',
    repoUrl: '', // Add your GitHub repository URL here when ready
    image: 'assets/images/project-smartcalc.png',
    imageAlt: 'Screenshot of SmartCalc Pro web calculator',
    mockupType: 'smartcalc'
  },
  {
    id: 'jee-mains-cbt-portal',
    title: 'JEE Mains CBT Portal',
    category: 'Web Application / EdTech & CBT',
    status: 'Live Web App',
    description:
      'An NTA-inspired Computer-Based Test (CBT) practice portal for JEE Main 2027 featuring chapter-wise practice, 75-question full mock tests, custom timed exams, a 5-state question palette, and localStorage performance analytics.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'LocalStorage'],
    liveUrl: 'https://rakeshbarik123.github.io/JEE-MAINS-CBT-Portal/',
    liveLabel: 'Live Demo',
    repoUrl: 'https://github.com/rakeshbarik123/JEE-MAINS-CBT-Portal',
    image: 'assets/images/project-jee-cbt.jpg',
    imageAlt: 'Screenshot of JEE Mains CBT Portal dashboard and practice modes'
  }
];
