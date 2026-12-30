# Manoj S — Developer Portfolio

A responsive personal portfolio website built with vanilla **HTML5**, **CSS3**, and **JavaScript**. Showcases my background, technical skills, projects, internship, certifications, achievements, and a working contact form.

## Features

- **Responsive Design** — Works across desktop, tablet, and mobile devices with a sticky navbar and hamburger menu.
- **Interactive CLI Terminal** — Slide-out terminal drawer supporting commands: `help`, `about`, `skills`, `projects`, `stats`, `contact`, and `clear`.
- **Typing Hero & Particle Background** — Animated role rotation and lightweight `<canvas>` background effect.
- **Project Detail Modals** — Clean overview modals for each featured project.
- **Working Contact Form** — Powered by [FormSubmit](https://formsubmit.co/) (AJAX) with spam protection (`_honey`) and toast notifications.

## Featured Projects

| Project | Description | Links |
|---|---|---|
| **Coding Practice Platform (CodePrep Pro)** | Web-based coding and DSA practice platform with collapsible topic sheets, coding challenges, MCQ assessments, Spring Boot REST APIs, MySQL, Spring Data JPA, and browser-based Python/JavaScript execution. | Details modal |
| **SimuFlow-Studio (Mini MatLab)** | Java (Maven) Simulink-inspired block simulation app with a C++ backend using the Forward Euler Method. | [GitHub](https://github.com/Manoj946/simuflow-studio) · [LinkedIn](https://lnkd.in/p/eBZ_unS6) |
| **Sudoku Solver** | Web-based Sudoku application featuring a Backtracking Auto Solver and a playable game with difficulty levels and limited hints. | [GitHub](https://github.com/Manoj946/Sudoku-Solver) · [Live Demo](https://sudoku-solver-by-manoj.vercel.app/) |

## Tech Stack

- **Frontend:** HTML5, CSS3, JavaScript (ES6+)
- **Icons & Fonts:** Font Awesome 6.4, Google Fonts (`Inter`, `Outfit`, `Fira Code`)
- **Contact Form:** FormSubmit AJAX endpoint

## Project Structure

```text
Portfolio_Manoj/
├── index.html      # Page structure, content, and modals
├── styles.css      # Theme, layout, animations, and responsive rules
├── script.js       # Canvas particles, CLI drawer, modals, and form handler
├── .gitignore      # Common OS/editor files to exclude from Git
└── README.md       # Project documentation
```

## Run Locally

1. Clone this repository:
   ```bash
   git clone https://github.com/Manoj946/<your-repo-name>.git
   cd <your-repo-name>
   ```
2. Open the folder in **VS Code** and launch `index.html` using **Live Server** (recommended so the FormSubmit contact form runs over `http://` instead of `file://`).

## Contact Form Setup (First-Time Deployment)

After deploying to Vercel, Netlify, or GitHub Pages:
1. Submit one test message from the **Contact** section.
2. Open the confirmation email from **FormSubmit** in your inbox and click **Activate Form** once.

## Connect With Me

- **Email:** manojkiotianeee@gmail.com
- **LinkedIn:** [linkedin.com/in/manoj946](https://linkedin.com/in/manoj946)
- **GitHub:** [github.com/Manoj946](https://github.com/Manoj946)
- **Location:** Salem, Tamil Nadu, India

## License

This project is open for personal reference and learning. Feel free to customize it for your own portfolio.
