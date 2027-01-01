import type { ComponentProps } from "react";
import ProjectCard from "../Components/molecule/ProjectCard";
import { Role } from "./roles";
import { Tech } from "./tech";

// id is what nodeProjects refers to, so titles can change freely
export type Project = ComponentProps<typeof ProjectCard> & { id: number };

// Shared by Other Projects (which lists them all) and the Experience timeline (which picks some per node)
export const projects: Project[] = [
  {
    id: 6,
    date: 2026,
    title: "Animaga Guidebook",
    imageSrc: "Artwork/OtherProject/animaga.png",
    description: `In charge of redesigning the map of the floorplan & making it interactible for users on desktop and mobile for a large scale convention
                    \nRedesigned parts of the UI
                `,
    role: Role.FrontEnd,
    techList: [Tech.React, Tech.TailwindCSS, Tech.Illustrator, Tech.Figma],
    linkList: ["https://guide.animaga.com.au/"],
  },
  {
    id: 5,
    date: 2025,
    title: "CloudTable",
    imageSrc: "Artwork/OtherProject/CloudTable.png",
    description: `Made a spreadsheet app using the T3 Stack including: Login, Create and Manipulate Table, and Different Users
                \nImplemented google's authentication and made the backend, database, frontend using T3 deployed on Vercel
                `,
    role: Role.FullStack,
    techList: [Tech.React, Tech.TailwindCSS, Tech.T3Stack, Tech.NextJS, Tech.NextAuthJS, Tech.TRPC, Tech.Prisma, Tech.PostgreSQL],
    linkList: ["https://youtu.be/Iu_dQNK4H24", "https://cloud-table-prototype.vercel.app/"],
  },
  {
    id: 4,
    date: 2025,
    title: "Recreating Discord",
    imageSrc: "Artwork/OtherProject/DiscordDemo.png",
    description: `Replicating Discord's layout and DM functionality; experimenting full-stack development
                      React + Vite for Frontend; Node.js and Express.js for backend
                      Able to send messages and view chat history saved to a file (locally)
                      (Only frontend page hosted)`,
    role: Role.FullStack,
    techList: [Tech.React, Tech.TailwindCSS, Tech.Vite, Tech.ExpressJS, Tech.NodeJS, Tech.GitHub],
    linkList: ["https://github.com/Davadakus/discord-demo", "https://discord-demo-black.vercel.app/"],
  },
  {
    id: 3,
    date: 2024,
    title: "Beacon Visualizer",
    imageSrc: "Artwork/OtherProject/BeaconVisualizer.png",
    description: `A React Project for a 24 Hour Hackathon
                      Simulates tracking a device travelling in a rocket from a notepad document
                      Used three.js for 3D visualizaiton`,
    role: Role.FrontEnd,
    techList: [Tech.React, Tech.TailwindCSS, Tech.Vite, Tech.D3, Tech.ThreeJS, Tech.GitHub],
    linkList: ["https://github.com/Davadakus/ANT61Hackathon", "https://www.youtube.com/watch?v=Cik_anyDUuw", "https://discord-demo-black.vercel.app/"],
  },
  {
    id: 2,
    date: 2024,
    title: "Game Based Learning Website",
    imageSrc: "Artwork/OtherProject/GBL.png",
    description: `React Project for a University Capstone Project
                      Allows you to upload your class materials PDF to an AI Tutor (Gemini) and group them
                      The AI generates questions for users to test themselves
                      You can ask the AI regarding specific questions on screen and will give you feedback`,
    role: Role.FrontEnd,
    techList: [Tech.React, Tech.TailwindCSS, Tech.Vite, Tech.FastAPI, Tech.Docker, Tech.GitHub],
    linkList: ["https://youtu.be/gqQlONmrvE4"],
  },
  {
    id: 1,
    date: 2022,
    title: "Haato's Diary",
    imageSrc: "Artwork/OtherProject/Haato's Diary.png",
    description: `An open-source, fan-made, visual novel I had a small hand in
                      First experience working with others through GitHub Forks and coordinating through a trello board`,
    role: Role.GameDev,
    techList: [Tech.Python, Tech.RenPy],
    linkList: ["https://wws-haato.itch.io/haatos-diary", "https://www.youtube.com/watch?v=tRLvKY_WZwU", "https://discord-demo-black.vercel.app/"],
  },
];

// Which projects each Experience timeline node shows in Other Projects, by id.
// Keyed by the node's layer name in Illustrator (data-name="1-1" in the exported SVG)
export const nodeProjects: Record<string, number[]> = {
  // Test: the first three projects
  "1-1": [1, 2, 3], // Haato's Diary, Game Based Learning, Beacon Visualizer, Recreating Discord
  "1-2": [4, 5, 6], // CloudTable, Animaga Guidebook
  "1-3": [],
};
