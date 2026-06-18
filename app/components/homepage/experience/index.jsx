// @flow strict

import { experiences } from "@/utils/data/experience";
import Image from "next/image";
import { BsPersonWorkspace } from "react-icons/bs";
import experience from '../../../assets/lottie/code.json';
import AnimationLottie from "../../helper/animation-lottie";
import GlowCard from "../../helper/glow-card";

function Experience() {
  return (
    <div id="experience" className="relative z-50 border-t my-12 lg:my-24 border-[#25213b]">
      <Image
        src="/section.svg"
        alt="Hero"
        width={1572}
        height={795}
        className="absolute top-0 -z-10"
        priority
      />

      <div className="flex justify-center my-5 lg:py-8">
        <div className="flex  items-center">
          <span className="w-24 h-[2px] bg-[#1a1443]"></span>
          <span className="bg-[#1a1443] w-fit text-white p-2 px-5 text-xl rounded-md">
            Experiences
          </span>
          <span className="w-24 h-[2px] bg-[#1a1443]"></span>
        </div>
      </div>

      <div className="py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          <div className="flex justify-center items-start">
            <div className="w-full h-full">
              <AnimationLottie animationPath={experience} />
            </div>
          </div>

          <div>
            <div className="relative">
              <div className="flex flex-col gap-6">
                {experiences.map((exp) => (
                  <div key={exp.id} className="flex items-start group">
                    <div className="flex flex-col items-center mr-6">
                      <div className="w-4 h-4 rounded-full border-2 border-[#22183a] bg-gradient-to-r from-indigo-500 to-teal-400"></div>
                      <div className="w-px bg-[#241a37] flex-1 mt-2"></div>
                    </div>

                    <GlowCard key={exp.id} identifier={`experience-${exp.id}`}>
                      <div className="p-4 relative">
                        <Image
                          src="/blur-23.svg"
                          alt="Hero"
                          width={1080}
                          height={200}
                          className="absolute bottom-0 opacity-80"
                        />
                        <div className="flex justify-center">
                          <p className="text-xs sm:text-sm text-[#16f2b3]">
                            {exp.duration}
                          </p>
                        </div>

                        <div className="flex items-center gap-x-4 px-1 py-4">
                          <div className="w-12 h-12 flex items-center justify-center rounded-md bg-[#0f1220] border border-[#2a2e5a]">
                            <BsPersonWorkspace size={26} className="text-violet-400" />
                          </div>

                          <div className="flex-1">
                            <p className="text-base sm:text-xl mb-1 font-medium uppercase">
                              {exp.title}
                            </p>
                            <p className="text-sm sm:text-base text-gray-300">
                              {exp.company}
                            </p>
                          </div>
                        </div>

                        {exp.description && (
                          <p className="text-sm text-gray-300 mb-3 px-1">
                            {exp.description}
                          </p>
                        )}

                        {exp.skills && (
                          <div className="flex flex-wrap gap-2 px-1">
                            {exp.skills.map((skill) => (
                              <span key={skill} className="text-xs bg-[#0f1220] px-3 py-1 rounded-full text-gray-300 border border-[#2a2e5a]">
                                {skill}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </GlowCard>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Experience;