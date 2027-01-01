import type { ComponentProps } from "react";
import ProjectCard from "../Components/molecule/ProjectCard";
import { Role } from "./roles";
import { Tech } from "./tech";

// id is what nodeProjects refers to, so titles can change freely
export type Project = ComponentProps<typeof ProjectCard> & { id: number };

export const careerProjects: Project[] = [ 
    {
        id: 1,
        date: 2026,
        title: "Collage Induction Project",
        imageSrc: "Artwork/OtherProject/Kinoverse.png",
        description: `A project I was asked to make as a demo before joining collage which is just a simple website that displays popular movies using IMDB API
                        \nIncludes basic features like searching, rating, and recommendations
                    `,
        role: Role.FullStack,
        techList: [Tech.React, Tech.TailwindCSS, Tech.Figma],
        // linkList: ["https://guide.animaga.com.au/"],
    },
];

export const nodeProjects: Record<string, number[]> = {
  "1-2": [1], // Collage Induction Project
};
