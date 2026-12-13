import tailwind from "./icons/tailwind.svg";
import reactRouter from "./icons/react-router.svg";
import mongoose from "./icons/Mongoose.js.svg";
import googleCloud from "./icons/GoogleCloud.svg";
import motion from "./icons/motion.png";
import reactNative from "./icons/reactNative.svg";
import express from "./icons/express.png";
import expo from "./icons/expo.svg";
import typeScript from "./icons/TypeScript.svg";
import git from "./icons/Git.svg";
import postman from "./icons/Postman.svg";
import figma from "./icons/Figma.svg";
import psu from "./icons/psu2.jpg";
import nucamp from "./icons/nucamp.png";
import ciee from "./icons/ciee.png";
import campCritic from "../images/CampCritic.webp";
import beyondTheScript from "../images/BeyondTheScript.webp";
import campCriticMobile from "../images/CampCriticMobile.webp";
import vercel from "./icons/Vercel.svg";
import scrySurvive from "../images/mtg-life.webp";
import jest from "./icons/Jest.svg";
import vite from "./icons/Vite.js.svg";
import vibesMeet from "../images/VibesMeet.webp";
import lilyValentine from "../images/LilyValentine.webp";
import html from "./icons/devicon-html5.svg";
import css from "./icons/devicon-css3.svg";
import javaScript from "./icons/devicon-javascript.svg";
import redux from "./icons/devicon-redux.svg";
import mongoDb from "./icons/devicon-mongodb.svg";
import firebase from "./icons/devicon-firebase.svg";
import nodeJs from "./icons/devicon-nodejs.svg";
import gitHub from "./icons/devicon-github.svg";

export const Bio = {
    name: "Tyler J. Miller",
    roles: ["React Developer", "React Native Developer", "Frontend Developer"],
    description:
        "I build web and mobile apps with React, React Native, and TypeScript. As an intern at Vibes Meet, I worked on messaging, in-app tipping, and moderation in a production React Native app. As a freelancer, I design and build portfolio sites for artists and performers.",
    github: "https://github.com/TylerJM27",
    resume: "https://drive.google.com/file/d/1iZvtH9WPcaZsvNBDYCXRvMwZmKdihV54/view?usp=sharing",
    linkedin: "https://www.linkedin.com/in/tyler-jacob-miller/",
};

export const skills = [
    {
        title: "Front End",
        skills: [
            {
                name: "React",
                image: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9Ii0xMS41IC0xMC4yMzE3NCAyMyAyMC40NjM0OCI+CiAgPHRpdGxlPlJlYWN0IExvZ288L3RpdGxlPgogIDxjaXJjbGUgY3g9IjAiIGN5PSIwIiByPSIyLjA1IiBmaWxsPSIjNjFkYWZiIi8+CiAgPGcgc3Ryb2tlPSIjNjFkYWZiIiBzdHJva2Utd2lkdGg9IjEiIGZpbGw9Im5vbmUiPgogICAgPGVsbGlwc2Ugcng9IjExIiByeT0iNC4yIi8+CiAgICA8ZWxsaXBzZSByeD0iMTEiIHJ5PSI0LjIiIHRyYW5zZm9ybT0icm90YXRlKDYwKSIvPgogICAgPGVsbGlwc2Ugcng9IjExIiByeT0iNC4yIiB0cmFuc2Zvcm09InJvdGF0ZSgxMjApIi8+CiAgPC9nPgo8L3N2Zz4K",
            },
            {
                name: "TypeScript",
                image: typeScript,
            },
            {
                name: "JavaScript",
                image: javaScript,
            },
            {
                name: "HTML",
                image: html,
            },
            {
                name: "CSS",
                image: css,
            },
            {
                name: "Tailwind CSS",
                image: tailwind,
            },
            {
                name: "Redux",
                image: redux,
            },
            {
                name: "React Router",
                image: reactRouter,
            },
            {
                name: "Motion",
                image: motion,
            },
            {
                name: "Vite",
                image: vite,
            },
        ],
    },
    {
        title: "Back End",
        skills: [
            {
                name: "Node.js",
                image: nodeJs,
            },
            {
                name: "Express",
                image: express,
            },
            {
                name: "MongoDB",
                image: mongoDb,
            },
            {
                name: "Mongoose",
                image: mongoose,
            },
            {
                name: "Firebase",
                image: firebase,
            },
            {
                name: "Google Cloud",
                image: googleCloud,
            },
        ],
    },
    {
        title: "Mobile",
        skills: [
            {
                name: "React Native",
                image: reactNative,
            },
            {
                name: "Expo",
                image: expo,
            },
        ],
    },
    {
        title: "Tools",
        skills: [
            {
                name: "Git",
                image: git,
            },
            {
                name: "GitHub",
                image: gitHub,
            },
            {
                name: "Figma",
                image: figma,
            },
            {
                name: "Postman",
                image: postman,
            },
            {
                name: "Jest",
                image: jest,
            },
            {
                name: "Vercel",
                image: vercel,
            },
        ],
    },
];

export const experiences = [
    {
        id: 0,
        img: lilyValentine,
        role: "Freelance Web Developer",
        company: "Lily Valentine",
        date: "Oct 2026 - Nov 2026",
        desc: "Designed and developed a responsive portfolio website for a comedian, writer, and performer, turning a hand-drawn homepage sketch into an animated, accessible React and TypeScript site.",
        skills: [
            "React",
            "TypeScript",
            "Vite",
            "Tailwind CSS",
            "React Router",
            "Git",
            "GitHub",
            "Vercel",
        ],
    },
    {
        id: 1,
        img: vibesMeet,
        role: "React Native Software Engineer Intern",
        company: "Vibes Meet LLC",
        date: "Aug 2025 - Dec 2025",
        desc: "Built and improved production React Native features including messaging, in app tipping, and moderation workflows using TypeScript, Expo, and Git while collaborating across product and design teams.",
        skills: [
            "React Native",
            "TypeScript",
            "Expo",
            "Git",
            "GitHub",
            "Jira",
            "Confluence",
            "Figma",
            "Slack"
        ],
    },
    {
        id: 2,
        img: beyondTheScript,
        role: "Freelance Web Developer",
        company: "Beyond The Script",
        date: "July 2025 - October 2025",
        desc: "Designed and developed a responsive portfolio website for a local artist, translating Figma based designs into a polished React and Tailwind CSS interface focused on visual storytelling and usability.",
        skills: [
            "React",
            "JavaScript",
            "HTML",
            "CSS",
            "Tailwind CSS",
            "Motion",
            "React Router",
            "Git",
            "GitHub",
            "Figma",
            "Vercel",
        ],
        // doc: "https://beyond-the-script.vercel.app/",
    },
];

export const education = [
    {
        id: 0,
        img: nucamp,
        school: "Nucamp Coding Bootcamp",
        date: "Sept 2024 - Mar 2025",
        location: "Portland, Oregon",
        grade: false,
        desc: "Completed a comprehensive, hands-on bootcamp that covered full-stack web development, including front-end technologies such as HTML, CSS, JavaScript, React, and back-end technologies such as Node.js, Express, and MongoDB. Gained practical experience through building real-world projects, debugging, and deploying applications, with a focus on responsive design, user experience, and efficient code practices.",
        degree: "Full-Stack Mobile and Web Development Certificate",
    },
    {
        id: 1,
        img: psu,
        school: "Portland State University",
        date: "Oct 2016 - Dec 2021",
        location: "Portland, Oregon",
        grade: "3.8 GPA",
        desc: "I earned a degree in Criminal Justice/Criminology and Arabic Language from Portland State University. My studies provided me with a strong foundation in understanding legal systems, criminology theories, and the sociocultural dynamics that influence crime. Additionally, my focus on Arabic language equipped me with advanced communication skills and a deeper understanding of Middle Eastern cultures and geopolitics, making me adept at analyzing diverse perspectives in both criminal justice and global contexts.",
        degree: "Bachelor of Arts: Criminal Justice/Criminology & Arabic",
    },
    {
        id: 2,
        img: ciee,
        school: "CIEE Intensive Arabic Program",
        date: "Sept 2017 - May 2018",
        location: "Rabat, Morocco",
        grade: "4.0 GPA",
        desc: "Completed a nine-month immersive Arabic language program in Rabat, Morocco, through CIEE. Gained advanced proficiency in Modern Standard Arabic and local dialects while engaging in cultural exchange and academic coursework.",
        degree: "Education Abroad",
    },
];

export const projects = [
    {
        id: 0,
        title: "Lily Valentine - Comedy & Performance Portfolio",
        date: "Oct 2026 - Nov 2026",
        description:
            "I designed and built this site for a Chicago-based comedian, turning a hand-drawn sketch into an animated React and TypeScript site. Its scroll-driven flipbook lets visitors page through a 20-page writing packet, and it supports keyboard navigation and reduced motion.",
        image: lilyValentine,
        tags: [
            "React",
            "TypeScript",
            "Vite",
            "Tailwind CSS",
            "React Router",
            "Git",
            "GitHub",
            "Vercel",
        ],
        category: "web app",
        github: "https://github.com/TylerJM27/valentine-portfolio",
        webapp: "https://lily-valentine-portfolio.vercel.app/",
    },
    {
        id: 1,
        title: "Scry & Survive - A Magic The Gathering life counter",
        date: "April 2025 - Present",
        description:
            "I built this life counter for multiplayer Commander games. It tracks life totals, poison counters, and commander damage, and its commander search uses the Scryfall API to put each card's art behind its player. I'm now rebuilding it as an iOS and Android app with React Native and Expo.",
        image: scrySurvive,
        tags: [
            "React",
            "JavaScript",
            "Tailwind CSS",
            "Git",
            "GitHub",
            "Vercel",
        ],
        category: ["web app", "mobile app"],
        status: "Mobile app in development",
        github: "https://github.com/TylerJM27/mtg-life-counter",
        webapp: "https://mtg-life-counter-tawny.vercel.app/",
    },
    {
        id: 2,
        title: "Beyond The Script",
        date: "July 2025 - October 2025",
        description:
            "I built this portfolio for a Portland theatre artist around a custom velvet curtain that closes and opens between pages. It's animated with the browser's Web Animations API so it stays smooth while the next page loads. Visitors can filter work by discipline and open photo and video galleries for each production.",
        image: beyondTheScript,
        tags: [
            "React",
            "JavaScript",
            "Tailwind CSS",
            "Motion",
            "React Router",
            "Git",
            "GitHub",
            "Vercel",
        ],
        category: "web app",
        github: "https://github.com/TylerJM27/beyond-the-script-",
        webapp: "https://beyond-the-script.vercel.app/",
    },
    {
        id: 3,
        title: "CampCritic Mobile",
        date: "Dec 2024 - April 2025",
        description:
            "I built this campsite app with React Native and Expo during the Nucamp bootcamp. It has swipe gestures, saved favorites, ratings and comments, profile photos, and reservation notifications, with Redux keeping data on the device between sessions.",
        image: campCriticMobile,
        tags: [
            "React Native",
            "Expo",
            "Redux",
            "JavaScript",
            "Git",
            "GitHub",
        ],
        category: "mobile app",
        github: "https://github.com/TylerJM27/camp-critic-mobile",
        webapp: "",
    },
    {
        id: 4,
        title: "CampCritic - Your Guide to the Best Campsites",
        date: "Oct 2024 - Nov 2024",
        description:
            "I built this campsite directory with React during the Nucamp bootcamp. Visitors can browse campsites and read or leave rated comments. Redux Toolkit manages the data, and Formik handles form validation.",
        image: campCritic,
        tags: [
            "React",
            "Redux",
            "React Router",
            "JavaScript",
            "Reactstrap",
            "Formik",
            "Git",
            "GitHub",
            "Google Cloud",
            "Firebase",
        ],
        category: "web app",
        github: "https://github.com/TylerJM27/camp-critic",
        webapp: "https://react-deploy-test-443305.web.app/",
    },
];
