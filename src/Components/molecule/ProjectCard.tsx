import "./ProjectCard.css";
import Branch from "../organism/Branch";
import CornerFrame from "../atom/CornerFrame";
import DropdownContainer from "../template/DropdownContainer";
import { Role, RoleDefinitions } from "../../data/roles";
import { Tech } from "../../data/tech";

interface ProjectCardProps {
  imageSrc: string;
  title: string;
  date: number;
  description: string;
  role: Role;
  techList: Tech[];
  linkList?: string[];
  reverse?: boolean;
}

export default function ProjectCard({
  imageSrc,
  title,
  date,
  description,
  role,
  techList,
  linkList,
  reverse = false,
}: ProjectCardProps) {

  return (
    <DropdownContainer className="flex flex-col">
      {(details) => (
        <>
          <div className ={`${reverse ? "projects-card-reverse" : "projects-card"} ${details ? "z-20 bg-neutral-900/80" : "bg-neutral-700 max-h-[420px]"}`} >
            {/* <CornerFrame expanded={details} /> */}
            <div className={`projects-card-image ${details ? "flex-[1.3]" : `flex-1 -translate-y-10`}`}>
              <div className="relative block w-full h-full bg-neutral-800">
                <CornerFrame />
                <img src={imageSrc} draggable="false" className="w-full h-full object-contain"/>
              </div>
            </div>
            <div className="projects-card-body">
              <div>
                <div className={`duration-300 ease-out bg-neutral-900 px-3 py-4 ${details ? "" : "p-6"}`}>
                  <h1 className={`font-semibold flex transition-[font-size] duration-300 ease-out } ${details ? "text-4xl" : "text-7xl"}`}>{title}</h1>
                  <h2 className={`transition-[font-size] duration-300 ease-out text-neutral-400 ${details ? "text-xl" : "text-3xl"}`}> {RoleDefinitions[role].name} // {date} </h2>
                </div>
                <div className={`grid transition-[grid-template-rows] duration-300 ease-out ${details ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                  <div className="overflow-hidden">
                    <div className="text-body block whitespace-pre-line my-4">
                      <div className="text-neutral-400">
                        Details
                      </div>
                      <div>{description}</div>
                    </div>
                    <Branch role={role} techList={techList} linkList={linkList} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </DropdownContainer>

  );
}
