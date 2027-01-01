export enum Category {
  FrontEnd = "FrontEnd",
  BackEnd = "BackEnd",
  Tools = "Tools",
  Utility = "Utility",
  GameDev = "GameDev",
}

export enum Tech {
  React = "React",
  JavaScript = "JavaScript",
  TailwindCSS = "TailwindCSS",
  ReactRouter = "ReactRouter",
  ThreeJS = "ThreeJS",
  D3 = "D3",

  Python = "Python",
  Java = "Java",
  FastAPI = "FastAPI",
  NodeJS = "NodeJS",
  ExpressJS = "ExpressJS",
  NextJS = "NextJS",
  NextAuthJS = "NextAuthJS",
  TRPC = "TRPC",
  PostgreSQL = "PostgreSQL",
  Prisma = "Prisma",
  MySQL = "MySQL",
  T3Stack = "T3Stack",

  Unity = "Unity",
  CSharp = "CSharp",
  RenPy = "RenPy",

  GitHub = "GitHub",
  Gradle = "Gradle",
  Poetry = "Poetry",
  Docker = "Docker",
  Vite = "Vite",
  WSL2 = "WSL2",

  ClipStudioPaint = "ClipStudioPaint",
  Photoshop = "Photoshop",
  PremierePro = "PremierePro",
  Illustrator = "Illustrator",
  Figma = "Figma",
  FLStudio = "FLStudio",
  Ableton = "Ableton",
}

interface TechDefinition {
  name: string;
  description: string;
  category: Category;
}

export const TechDefinitions: Record<Tech, TechDefinition> = {
  // Front-End
  [Tech.React]: {
    name: "React",
    description: "JavaScript library for building user interfaces out of reusable components",
    category: Category.FrontEnd,
  },
  [Tech.JavaScript]: {
    name: "JavaScript",
    description: "The programming language of a website",
    category: Category.FrontEnd,
  },
  [Tech.TailwindCSS]: {
    name: "TailwindCSS",
    description: "CSS framework for easy styling",
    category: Category.FrontEnd,
  },
  [Tech.ReactRouter]: {
    name: "React Router",
    description: "Client-side routing for React apps, mapping URLs to components",
    category: Category.FrontEnd,
  },
  [Tech.ThreeJS]: {
    name: "Three.js",
    description: "JavaScript library for rendering 3D graphics with WebGL",
    category: Category.FrontEnd,
  },
  [Tech.D3]: {
    name: "D3.js",
    description: "JavaScript library for data-driven visualizations with SVG and Canvas",
    category: Category.FrontEnd,
  },

  // Back-End
  [Tech.Python]: {
    name: "Python",
    description: "A general-purpose backend language",
    category: Category.BackEnd,
  },
  [Tech.Java]: {
    name: "Java",
    description: "Definition of object-orientation programming language",
    category: Category.BackEnd,
  },
  [Tech.FastAPI]: {
    name: "FastAPI",
    description: "Python web framework for building fast, typed APIs",
    category: Category.BackEnd,
  },
  [Tech.NodeJS]: {
    name: "Node.js",
    description: "JavaScript runtime for running JavaScript outside the browser, typically on servers",
    category: Category.BackEnd,
  },
  [Tech.ExpressJS]: {
    name: "Express.js",
    description: "A minimal web framework for Node.js for building servers and APIs",
    category: Category.BackEnd,
  },
  [Tech.NextJS]: {
    name: "Next.js",
    description: "React framework with server rendering, routing, and API routes",
    category: Category.BackEnd,
  },
  [Tech.NextAuthJS]: {
    name: "NextAuth.js",
    description: "An authentication library for Next.js",
    category: Category.BackEnd,
  },
  [Tech.TRPC]: {
    name: "tRPC",
    description: "End-to-end type-safe APIs for TypeScript without writing schemas",
    category: Category.BackEnd,
  },
  [Tech.PostgreSQL]: {
    name: "PostgreSQL",
    description: "Open-source relational database",
    category: Category.BackEnd,
  },
  [Tech.Prisma]: {
    name: "Prisma",
    description: "A type-safe ORM for Node.js and TypeScript",
    category: Category.BackEnd,
  },
  [Tech.MySQL]: {
    name: "MySQL",
    description: "Open-source relational database",
    category: Category.BackEnd,
  },
  [Tech.T3Stack]: {
    name: "T3 Stack",
    description: "A full-stack package combining Next.js, tRPC, Prisma, Tailwind, and NextAuth",
    category: Category.BackEnd,
  },

  // Game Dev
  [Tech.Unity]: {
    name: "Unity",
    description: "A Game engine for 2D and 3D games",
    category: Category.GameDev,
  },
  [Tech.CSharp]: {
    name: "C#",
    description: "An object-oriented language used for Unity scripting and .NET",
    category: Category.GameDev,
  },
  [Tech.RenPy]: {
    name: "Ren'Py",
    description: "A Python-based engine for making visual novels",
    category: Category.GameDev,
  },

  // Tools
  [Tech.GitHub]: {
    name: "GitHub",
    description: "Main tool used for version control and collaborations",
    category: Category.Tools,
  },
  [Tech.Gradle]: {
    name: "Gradle",
    description: "A build automation tool for Java and Android projects",
    category: Category.Tools,
  },
  [Tech.Poetry]: {
    name: "Poetry",
    description: "A dependency management and packaging tool for Python",
    category: Category.Tools,
  },
  [Tech.Docker]: {
    name: "Docker",
    description: "A platform for packaging and running applications in containers",
    category: Category.Tools,
  },
  [Tech.Vite]: {
    name: "Vite",
    description: "A fast front-end build tool and dev server",
    category: Category.Tools,
  },
  [Tech.WSL2]: {
    name: "WSL2",
    description: "Windows Subsystem for Linux, which runs a real Linux kernel on Windows",
    category: Category.Tools,
  },

  // Utility
  [Tech.ClipStudioPaint]: {
    name: "Clip Studio Paint",
    description: "Digital Illustration Software",
    category: Category.Utility,
  },
  [Tech.Photoshop]: {
    name: "Photoshop",
    description: "Image editing software from Adobe",
    category: Category.Utility,
  },
  [Tech.PremierePro]: {
    name: "Premiere Pro",
    description: "Video editing software from Adobe",
    category: Category.Utility,
  },
  [Tech.Illustrator]: {
    name: "Illustrator",
    description: "Vector editing software from Adobe",
    category: Category.Utility,
  },
  [Tech.Figma]: {
    name: "Figma",
    description: "Tool for creating UI and Design prototypes",
    category: Category.Utility,
  },
  [Tech.FLStudio]: {
    name: "FL Studio",
    description: "A digital audio workstation for music production",
    category: Category.Utility,
  },
  [Tech.Ableton]: {
    name: "Ableton Live",
    description: "A digital audio workstation for music production and live performance",
    category: Category.Utility,
  },
};
