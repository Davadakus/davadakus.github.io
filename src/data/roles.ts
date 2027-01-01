import frontEndIcon from "../assets/Branch/Frontend.svg";
import backEndIcon from "../assets/Branch/Backend.svg";
import fullStackIcon from "../assets/Branch/Fullstack.svg";

export enum Role {
  FrontEnd = "FrontEnd",
  BackEnd = "BackEnd",
  FullStack = "FullStack",
  GameDev = "GameDev",
}

interface RoleDefinition {
  name: string;
  description: string;
  // Icon shown on the role's Branch card
  image: string;
}

export const RoleDefinitions: Record<Role, RoleDefinition> = {
  [Role.FrontEnd]: {
    name: "Front-End",
    description:
      "Designing the UI/UX part of a project, taking into account the: layout, visuals, and user flow",
    image: frontEndIcon,
  },
  [Role.BackEnd]: {
    name: "Back-End",
    description:
    "Handling the server logic, API calls, and database management",
    image: backEndIcon,
  },
  [Role.FullStack]: {
    name: "Full-Stack",
    description:
      "Handling both Frontend & Backend responsibilities for the project to function",
    image: fullStackIcon,
  },
  [Role.GameDev]: {
    name: "Game Development",
    description:
      "Developing the art, animation, code, and mechanics of a game",
    image: "/Artwork/arknights_guard.webp",
  },
};
