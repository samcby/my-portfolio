"use client";
import Image from "next/image";
import TimelineDynamics from "@/components/experience/TimelineDynamics";
import AwardsSection from "@/components/about/AwardsSection";
import { useTheme } from "@/context/ThemeContext";
import { educationData } from "@/data/educationData";
import { FaGraduationCap, FaCalendarAlt, FaBook } from "react-icons/fa";
import { BsSearch } from "react-icons/bs";
import { GiAchievement } from "react-icons/gi";

const cardStyle = (isDarkMode) => `
  p-4 sm:p-6 rounded-2xl border border-[var(--surface-border)]
  ${
    isDarkMode
      ? "bg-[#0f172a]"
      : "bg-white"
  }
  ${
    isDarkMode
      ? "shadow-[0_4px_12px_rgba(0,0,0,0.3)]"
      : "shadow-[0_4px_12px_rgba(0,0,0,0.1)]"
  }
`;

const TabDataContent = () => {
  const { isDarkMode } = useTheme();
  
  const TAB_DATA = [
    {
      title: "Experience",
      id: "experience",
      content: (
        <div className="flex flex-col items-center justify-center w-full overflow-visible min-h-[500px]">
          <TimelineDynamics />
        </div>
      ),
    },
    {
      title: "Education",
      id: "education",
      content: (
        <div className="flex flex-col items-center justify-center w-full max-w-2xl mx-auto px-4 sm:px-6">
          <div className="grid w-full gap-8 sm:gap-10" role="list">
            {educationData.map((edu, index) => (
              <div
                key={edu.degree}
                className={`${cardStyle(
                  isDarkMode
                )}`}
                role="listitem"
                aria-labelledby={`degree-${index}`}
              >
                <div className="mb-6 flex flex-col items-center gap-3 border-b border-[var(--surface-border)] pb-6 text-center">
                  <Image
                    src={isDarkMode && edu.darkLogo ? edu.darkLogo : edu.logo}
                    alt={`${edu.institution} ${edu.darkLogo ? "School of Engineering logo" : "emblem"}`}
                    width={edu.darkLogo ? 380 : 88}
                    height={edu.darkLogo ? 90 : 88}
                    className={edu.darkLogo ? "h-auto w-full max-w-[380px] object-contain" : "h-[88px] w-[88px] rounded-full bg-white object-contain"}
                    sizes={edu.darkLogo ? "(max-width: 640px) 75vw, 380px" : "88px"}
                  />
                  {!edu.darkLogo && (
                    <p className="text-lg font-semibold text-[var(--text-primary)]">{edu.institution}</p>
                  )}
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <FaGraduationCap
                    className={`text-xl ${
                      isDarkMode ? "text-[#58a6ff]" : "text-[#2075c7]"
                    }`}
                  />
                  <h3
                    className={`text-lg font-bold
                    ${isDarkMode ? "text-white" : "text-[#002b36]"}`}
                    id={`degree-${index}`}
                  >
                    {edu.degree}
                  </h3>
                </div>

                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <FaCalendarAlt
                      className={`text-sm ${
                        isDarkMode ? "text-gray-400" : "text-[#93a1a1]"
                      }`}
                    />
                    <span
                      className={`text-sm ${
                        isDarkMode ? "text-gray-400" : "text-[#93a1a1]"
                      }`}
                      aria-label="Study period"
                    >
                      {edu.period}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <GiAchievement
                      className={`text-base ${
                        isDarkMode ? "text-[#58a6ff]" : "text-[#2075c7]"
                      }`}
                    />
                    <span
                      className={`text-sm font-medium
                      ${isDarkMode ? "text-[#58a6ff]" : "text-[#2075c7]"}`}
                      aria-label="Grade Point Average"
                    >
                      GPA: {edu.gpa}
                    </span>
                  </div>
                </div>

                <div className="mt-4">
                  <div className="flex items-center gap-2 mb-2">
                    <FaBook
                      className={`text-sm ${
                        isDarkMode ? "text-gray-300" : "text-[#586e75]"
                      }`}
                    />
                    <h4
                      className={`text-sm font-semibold
                      ${isDarkMode ? "text-gray-300" : "text-[#586e75]"}`}
                      id={`courses-${index}`}
                    >
                      Key Courses
                    </h4>
                  </div>
                  <div
                    className="grid grid-cols-1 gap-[0.5rem] pl-6"
                    role="list"
                    aria-labelledby={`courses-${index}`}
                  >
                    {edu.courses.map((course, idx) => (
                      <div
                        key={idx}
                        className={`text-sm py-[0.4rem] px-2 rounded relative
                          ${
                            isDarkMode
                              ? "bg-[#232930] text-gray-300"
                              : "bg-[#e6e6e6] text-[#586e75]"
                          }
                          before:content-[''] before:absolute before:left-[-0.75rem] before:top-1/2 before:-translate-y-1/2
                          before:w-1.5 before:h-1.5 before:rounded-full
                          ${
                            isDarkMode
                              ? "before:bg-gray-500"
                              : "before:bg-[#93a1a1]"
                          }`}
                        role="listitem"
                      >
                        {typeof course === "string" ? (
                          course
                        ) : (
                          <div>
                            <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                              <span className="min-w-0">{course.name}</span>
                              <span
                                className={`w-fit text-xs font-medium px-2 py-0.5 rounded flex items-start gap-1 sm:max-w-[50%]
                                ${
                                  isDarkMode
                                    ? "bg-[#58a6ff]/20 text-[#58a6ff]"
                                    : "bg-[#2075c7]/20 text-[#2075c7]"
                                }`}
                                aria-label="Course achievement"
                              >
                                <GiAchievement className="mt-0.5 shrink-0 text-xs" />
                                {course.achievement}
                              </span>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {edu.teachingExperience?.length > 0 && (
                  <div className="mt-6">
                    <div className="flex items-center gap-2 mb-2">
                      <GiAchievement
                        className={`text-sm ${
                          isDarkMode ? "text-gray-300" : "text-[#586e75]"
                        }`}
                      />
                      <h4
                        className={`text-sm font-semibold
                        ${isDarkMode ? "text-gray-300" : "text-[#586e75]"}`}
                        id={`teaching-${index}`}
                      >
                        Teaching Experience
                      </h4>
                    </div>
                    <div
                      className="grid grid-cols-1 gap-[0.5rem] pl-6"
                      role="list"
                      aria-labelledby={`teaching-${index}`}
                    >
                      {edu.teachingExperience.map((exp, idx) => (
                        <div
                          key={idx}
                          className={`text-sm py-[0.4rem] px-2 rounded relative
                            ${
                              isDarkMode
                                ? "bg-[#232930] text-gray-300"
                                : "bg-[#e6e6e6] text-[#586e75]"
                            }
                            before:content-[''] before:absolute before:left-[-0.75rem] before:top-1/2 before:-translate-y-1/2
                            before:w-1.5 before:h-1.5 before:rounded-full
                            ${
                              isDarkMode
                                ? "before:bg-gray-500"
                                : "before:bg-[#93a1a1]"
                            }`}
                          role="listitem"
                        >
                          <div className="flex justify-between items-center">
                            <span>{exp.course}</span>
                            <span
                              className={`text-xs font-medium ml-2 px-2 py-0.5 rounded
                              ${
                                isDarkMode
                                  ? "bg-[#58a6ff]/20 text-[#58a6ff]"
                                  : "bg-[#2075c7]/20 text-[#2075c7]"
                              }`}
                            >
                              {exp.role}
                            </span>
                          </div>
                          <div
                            className={`text-xs mt-1
                            ${isDarkMode ? "text-gray-400" : "text-[#93a1a1]"}`}
                          >
                            {exp.period}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {edu.researchExperience?.length > 0 && (
                  <div className="mt-6">
                    <div className="flex items-center gap-2 mb-2">
                      <BsSearch
                        className={`text-sm ${
                          isDarkMode ? "text-gray-300" : "text-[#586e75]"
                        }`}
                      />
                      <h4
                        className={`text-sm font-semibold
                        ${isDarkMode ? "text-gray-300" : "text-[#586e75]"}`}
                        id={`research-${index}`}
                      >
                        Research Experience
                      </h4>
                    </div>
                    <div
                      className="grid grid-cols-1 gap-[0.5rem] pl-6"
                      role="list"
                      aria-labelledby={`research-${index}`}
                    >
                      {edu.researchExperience.map((exp, idx) => (
                        <div
                          key={idx}
                          className={`text-sm py-[0.4rem] px-2 rounded relative
                            ${
                              isDarkMode
                                ? "bg-[#232930] text-gray-300"
                                : "bg-[#e6e6e6] text-[#586e75]"
                            }
                            before:content-[''] before:absolute before:left-[-0.75rem] before:top-1/2 before:-translate-y-1/2
                            before:w-1.5 before:h-1.5 before:rounded-full
                            ${
                              isDarkMode
                                ? "before:bg-gray-500"
                                : "before:bg-[#93a1a1]"
                            }`}
                          role="listitem"
                        >
                          <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                            <span className="font-medium">{exp.title}</span>
                            <span
                              className={`w-fit shrink-0 text-xs font-medium px-2 py-0.5 rounded
                              ${
                                isDarkMode
                                  ? "bg-[#58a6ff]/20 text-[#58a6ff]"
                                  : "bg-[#2075c7]/20 text-[#2075c7]"
                              }`}
                            >
                              {exp.period}
                            </span>
                          </div>
                          <div
                            className={`text-xs mt-1 mb-2
                            ${
                              isDarkMode ? "text-[#58a6ff]" : "text-[#2075c7]"
                            }`}
                          >
                            {exp.supervisor}
                          </div>
                          <div className="space-y-2">
                            <div className="text-xs space-y-1">
                              {exp.description.map((desc, i) => (
                                <div key={i} className="flex items-start gap-2">
                                  <span className="min-w-[6px]">•</span>
                                  <span>{desc}</span>
                                </div>
                              ))}
                            </div>
                            <div className="mt-2">
                              <div className="flex items-center text-xs">
                                <span
                                  className={`font-medium
                                  ${
                                    isDarkMode
                                      ? "text-gray-400"
                                      : "text-[#93a1a1]"
                                  }`}
                                >
                                  Tools:&nbsp;
                                </span>
                                <span
                                  className={`
                                  ${
                                    isDarkMode
                                      ? "text-[#58a6ff]"
                                      : "text-[#2075c7]"
                                  }`}
                                >
                                  {Object.values(exp.technologies)
                                    .flat()
                                    .join(" | ")}
                                </span>
                              </div>
                            </div>
              </div>
              </div>
                      ))}
              </div>
              </div>
                )}
              </div>
            ))}
              </div>
        </div>
      ),
    },
    {
      title: "Awards",
      id: "awards",
      content: (
        <AwardsSection />
      ),
    },
  ];

  return TAB_DATA;
};

export default TabDataContent;
