# Rakesh Barik — Personal Portfolio

A modern, corporate-styled personal portfolio website for **Rakesh Barik**, a student and aspiring software engineer from Purba Medinipur, West Bengal, India. Designed with a clean navy blue, white, slate, and subtle blue palette using pure **HTML5**, **CSS3**, and **Vanilla JavaScript (ES6+)**—no frameworks, no build tools, and ready for direct **GitHub Pages** deployment.

## Features

- **Corporate Visual Identity:** Navy blue, crisp white, slate, and subtle blue accents with clean typography and consistent spacing.
- **Pure Web Standards:** Zero frameworks, zero Node.js/build steps, works directly from `index.html`.
- **Dark & Light Theme System:** Navbar theme toggle with `localStorage` persistence and automatic OS `prefers-color-scheme` detection on first visit.
- **Responsive Design:** Tested and optimized for desktop, tablet, and mobile screens (`320px` to `1920px+`) with a compact mobile navigation drawer.
- **Antigravity Particle Field:** Full-page HTML5 Canvas particle simulation adapted from `kabillanta/antigravity-particle` (`Medusae`) physics—continuous organic drift, mouse gravitational attraction, breathing halo rim, and spring-like settling while keeping the native browser cursor.
- **Writing & Scroll Animations:** Letter-by-letter hero typing effect with blinking caret and zero layout shift, word-by-word section heading reveals, bidirectional staggered card animations, and subtle parallax.
- **Project Showcase:** Large project screenshots (`assets/images/project-alltools.png` and `assets/images/project-smartcalc.png`) managed centrally in `js/projects.js`.
- **Resume & Contact:** Direct PDF resume download (`assets/documents/resume.pdf` as `Rakesh_Barik_Resume.pdf`), `mailto:` email link, and GitHub profile link.
- **Accessible & SEO-Ready:** Semantic HTML5 landmarks, keyboard focus states, `aria-current` navigation tracking, skip-to-content link, Open Graph / Twitter Card metadata, and custom `RB` SVG favicon.

## Folder Structure

```text
My Portfolio/
├── index.html
├── README.md
├── assets/
│   ├── documents/
│   │   └── resume.pdf              # Place your resume PDF here
│   ├── icons/
│   │   └── favicon.svg             # Custom RB monogram favicon
│   └── images/
│       ├── profile.png             # Place your profile photograph here
│       ├── project-alltools.png    # Optional screenshot for AllTools
│       └── project-smartcalc.png   # Optional screenshot for SmartCalc Pro
├── css/
│   ├── animations.css              # Keyframes, scroll reveal, reduced-motion rules
│   ├── responsive.css              # Mobile, tablet, and desktop breakpoints
│   └── style.css                   # Design tokens, dark/light themes, layout styles
└── js/
    ├── cursor.js                   # Full-page Antigravity particle field (Medusae physics)
    ├── main.js                     # Typing effect, word/scroll reveals, navigation, projects
    ├── projects.js                 # Project data array & profile config
    └── theme.js                    # Dark/light theme toggle & persistence
```

## Running Locally

### Option 1: VS Code Live Server (Recommended)
1. Open this folder in **Visual Studio Code**.
2. Install the **Live Server** extension (by Ritwick Dey) if not already installed.
3. Right-click `index.html` and select **Open with Live Server**.

### Option 2: Direct Browser Open
Double-click `index.html` to open it directly in any modern web browser.

## Content & Asset Management

### 1. Add or Replace Your Profile Photograph
Place your real photograph at:
```text
assets/images/profile.png
```
If you use a `.jpg` or `.webp` file instead, update the `src` attribute on `#profile-photo` in `index.html` (and the `og:image` / `twitter:image` meta tags).

### 2. Add or Replace Your Resume PDF
Place your PDF resume at:
```text
assets/documents/resume.pdf
```
All **Download Resume** buttons in the Hero and Contact sections will automatically download it as `Rakesh_Barik_Resume.pdf`.

### 3. Add New Projects
Open `js/projects.js` and add a new object to the `PROJECTS_DATA` array:
```js
{
  id: 'my-new-project',
  title: 'Project Name',
  category: 'Web Application',
  description: 'Short description of what the project does.',
  technologies: ['HTML5', 'CSS3', 'JavaScript'],
  liveUrl: 'https://rakeshbarik123.github.io/ProjectName/',
  repoUrl: 'https://github.com/rakeshbarik123/ProjectName', // Optional
  image: 'assets/images/project-name.png', // Optional screenshot
  imageAlt: 'Preview of Project Name'
}
```

### 4. Configure Social Links
Update `PROFILE_CONFIG` in `js/projects.js` and the links in `index.html` (Hero, Contact, and Footer sections) whenever you want to add LinkedIn or other social profiles.

## Deploying to GitHub Pages

1. Create a new repository on GitHub (for example, `rakeshbarik123.github.io` for your main user site, or `portfolio` for a project site).
2. Upload all files from this folder to the repository, ensuring `index.html` is in the **root** directory.
3. Open your repository **Settings** on GitHub.
4. Go to **Pages** in the left sidebar.
5. Under **Build and deployment**, select **Deploy from a branch**.
6. Choose the `main` branch and `/ (root)` folder, then click **Save**.
7. Wait a minute for GitHub Pages to build—your portfolio will be live at your GitHub Pages URL.
