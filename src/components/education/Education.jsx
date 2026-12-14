import Image from "next/image";
import { educationData } from "@/data/educationData";
import { useTheme } from "@/context/ThemeContext";

function Courses({ courses }) {
  return (
    <section className="mt-8">
      <h4 className="mb-3 text-xl">Key Courses</h4>
      <ul className="rule divide-y divide-[var(--surface-border)] border-y text-sm">
        {courses.map((course) => {
          const name = typeof course === "string" ? course : course.name;
          return (
            <li key={name} className="flex flex-col gap-1 py-2.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
              <span>{name}</span>
              {course.achievement && (
                <span className="accent text-[0.82rem] font-semibold sm:max-w-[45%] sm:shrink-0 sm:text-right">
                  {course.achievement}
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function Research({ roles }) {
  return (
    <section className="mt-8">
      <h4 className="mb-4 text-xl">Research Experience</h4>
      <ul className="space-y-7">
        {roles.map((role) => (
          <li key={role.title} className="rule border-l-2 pl-4 sm:pl-6">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
              <p className="font-bold">{role.title}</p>
              <p className="quiet shrink-0 text-sm tabular-nums">{role.period}</p>
            </div>
            <p className="accent mt-1 text-sm font-semibold">{role.supervisor}</p>
            <ul className="muted mt-3 list-disc space-y-1 pl-4 text-sm leading-6">
              {role.description.map((line) => <li key={line}>{line}</li>)}
            </ul>
            <p className="quiet mt-3 text-sm">
              <strong>Tools:</strong> {Object.values(role.technologies).flat().join(" / ")}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function Education() {
  const { isDarkMode } = useTheme();
  return (
    <div className="divide-y divide-[var(--surface-border)]">
      {educationData.map((edu) => (
        <section
          key={edu.degree}
          className="grid items-start gap-6 py-12 first:pt-0 last:pb-0 lg:grid-cols-[16rem_1fr] lg:gap-16"
        >
          <div className="flex items-center gap-4 lg:flex-col lg:items-start">
            <Image
              src={isDarkMode && edu.darkLogo ? edu.darkLogo : edu.logo}
              alt={edu.institution}
              width={edu.darkLogo ? 270 : 80}
              height={edu.darkLogo ? 48 : 80}
              className={edu.darkLogo ? "h-auto w-full max-w-[310px]" : "size-[74px] rounded-full bg-white object-contain"}
            />
            {!edu.darkLogo && <p className="text-lg font-bold">{edu.institution}</p>}
          </div>
          <div>
            <h3 className="text-2xl sm:text-[1.7rem]">{edu.degree}</h3>
            <div className="muted mt-3 flex flex-wrap justify-between gap-2 text-sm font-semibold">
              <span>{edu.period}</span>
              <span className="accent">GPA: {edu.gpa}</span>
            </div>
            <Courses courses={edu.courses} />
            {edu.teachingExperience?.length > 0 && (
              <section className="mt-8">
                <h4 className="mb-4 text-xl">Teaching Experience</h4>
                {edu.teachingExperience.map((role) => (
                  <p key={role.course}>{role.course} / {role.role} / {role.period}</p>
                ))}
              </section>
            )}
            {edu.researchExperience?.length > 0 && <Research roles={edu.researchExperience} />}
          </div>
        </section>
      ))}
    </div>
  );
}
