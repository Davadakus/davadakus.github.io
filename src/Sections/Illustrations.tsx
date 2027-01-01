import "./Illustrations.css";

export default function Illustrations(){
    return(
        <div className ='header-section bg-zinc-300 animated-grid'>
            <div className="flex justify-center items-center">
              
              {/* <SectionHeader>Illustrations</SectionHeader> */}
              <div id="illustrations" className='header-title'>
                Illustrations
                <img src="Artwork/Chibi/ChibiDraw.webp" draggable="false" className="header-sticker wiggle-right translate-x-32 sm:translate-x-45"/>
              </div>
            </div>
            
            <div className="relative w-[90%] max-w-[2000px] mx-auto">
              <ul className='flex items-center justify-evenly gap-5 overflow-hidden'>
                <li>
                  <img src="Artwork/Irene.webp" draggable="false" className="illustration-anim hover:tilt"/>
                </li>

                <li>
                  <img src="Artwork/Archetto.webp" draggable="false" className="illustration-anim hover:tilt"/>
                </li>

                <li>
                  <img src="Artwork/Practice.webp" draggable="false" className="illustration-anim hover:tilt"/>
                </li>
              </ul>
              <a
                href="https://x.com/LyNLinLing"
                target="_blank"
                rel="noopener noreferrer"
                className="z-10 bg-white flex w-fit ml-auto py-1 px-3 rounded-3xl border-2 font-semibold text-xl border-neutral-400 hover:bg-neutral-100"
              >
                View More
              </a>
            </div>
          </div>
    );
}