import Image from "next/image";
import { educationData } from "@/data/educationData";
import { useTheme } from "@/context/ThemeContext";

function Courses({ courses }) {
  return (
    <section className="mt-8">
      <h4 className="mb-3 text-xl">Key Courses</h4>
      <ul className="rule divide-y divide-[var(--surface-border)] border-y">
        {courses.map((course) => {
          const { name, achievement } = typeof course === "string" ? { name: course } : course;
          const [code, title] = name.split(/ - (.*)/);
          const grade = achievement?.match(/^Achieved ([A-Z][+-]?)$/);
          return (
            <li key={name} className="grid grid-cols-[1fr_auto] items-baseline gap-x-4 gap-y-1 py-3 text-[0.9375rem] leading-6 sm:grid-cols-[7rem_minmax(0,1fr)_auto]">
              <span className="quiet col-start-1 text-[0.8125rem] font-bold tracking-wide">{code}</span>
              <span className="col-span-2 row-start-2 text-pretty sm:col-span-1 sm:col-start-2 sm:row-start-1">
                {title}
              </span>
              {grade ? (
                <span className="accent col-start-2 row-start-1 text-right font-bold sm:col-start-3">
                  <span className="sr-only">Achieved </span>{grade[1]}
                </span>
              ) : achievement && (
                <span className="accent col-span-2 text-sm font-semibold sm:col-start-2">{achievement}</span>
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
          <li key={role.title} className="border-l-2 border-[var(--control-border)] pl-4 sm:pl-6">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
              <p className="font-bold">{role.title}</p>
              <p className="quiet shrink-0 text-sm tabular-nums">{role.period}</p>
            </div>
            <p className="accent mt-1 text-sm font-semibold">{role.supervisor}</p>
            <ul className="muted mt-3 list-disc space-y-2 pl-4 text-[0.9375rem] leading-6">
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
          className="degree-block py-[var(--section-space)] first:pt-0 last:pb-0"
        >
          <div className="institution flex items-center gap-4 lg:flex-col lg:items-start">
            <Image
              src={isDarkMode && edu.darkLogo ? edu.darkLogo : edu.logo}
              alt={edu.institution}
              width={edu.darkLogo ? 270 : 80}
              height={edu.darkLogo ? 48 : 80}
              className={edu.darkLogo ? "h-auto w-full min-w-0 max-w-[310px]" : "size-[74px] rounded-full bg-white object-contain"}
            />
            {!edu.darkLogo && <p className="text-lg font-bold">{edu.institution}</p>}
          </div>
          <div>
            <h3 className="text-2xl leading-snug sm:text-[1.7rem]">{edu.degree}</h3>
            <div className="muted mt-3 flex flex-wrap justify-between gap-2 text-sm font-semibold tabular-nums">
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
