import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { IoPersonOutline } from "react-icons/io5";
import SkillTable from "../Components/atom/SkillTable";
import { SiAgentskills } from "react-icons/si";
import AboutButton from "../Components/atom/AboutButton";

export default function About(){
    const [showSkills, setShowSkills] = useState(false);
    
    return(
        <div className ='header-section'>
            {/* <SectionHeader>About</SectionHeader> */}
            <div className="flex justify-center items-center">
              <div id="about" className='header-title'>
                About
                <img src="Artwork/Chibi/ChibiAbout2.webp" draggable="false" className='header-sticker-2 wiggle-right translate-x-28 sm:translate-x-35'/>
              </div>
            </div>
            <div className='flex flex-wrap justify-center text-xl gap-10 max-w-[1600px] px-5 mx-auto'>
              <div className='flex relative size-[400px]'>
                <img src="Artwork/Lyn.webp" draggable="false" className='object-cover '/>
              </div>
              <div className='flex flex-1 basis-[600px] items-start justify-center text-center pt-10 max-w-[1000px]'>
                <div className="flex flex-col gap-10 w-full">
                  <div className="text-left space-y-5">
                    <div>
                      <p className='text-header'>LynLinLing/Davadakus</p>
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.p key={showSkills ? "skills" : "about"} className='text-subheader'
                          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
                          {showSkills ? "// Skills List" : "// Software Developer & Artist"}
                        </motion.p>
                      </AnimatePresence>
                    </div>
                    {/* Both panels share one grid cell, so the area keeps the size of the larger one */}
                    <div className="grid">
                      <motion.div className="[grid-area:1/1] space-y-3 text-neutral-600"
                        initial={false} animate={{ opacity: showSkills ? 0 : 1, y: showSkills ? -10 : 0 }} transition={{ duration: 0.2 }}
                        inert={showSkills} aria-hidden={showSkills}>
                        <p className='text-body'>I'm a software developer currently looking for experience. I'm most experienced in the frontend side of development but also comfortable working on full-stack projects. My personal interest is creating software with satisfying design </p>
                        <p className='text-body'>This portfolio showcases my past projects and also a catalog of illustrations showcasing my art journey. My favourite game is Arknights and a lot of my inspirations are taken from their style of design</p>
                      </motion.div>
                      <motion.div className="[grid-area:1/1]"
                        initial={false} animate={{ opacity: showSkills ? 1 : 0, y: showSkills ? 0 : 10 }} transition={{ duration: 0.2 }}
                        inert={!showSkills} aria-hidden={!showSkills}>
                        <SkillTable />
                      </motion.div>
                    </div>
                  </div>
                  <div className="flex gap-4 self-end">
                    <AboutButton
                      icon={IoPersonOutline}
                      label="About"
                      onClick={() => setShowSkills(false)}
                      pressed={!showSkills}
                    />
                    <AboutButton
                      icon={SiAgentskills}
                      label="Skills"
                      onClick={() => setShowSkills(true)}
                      pressed={showSkills}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
    );
}