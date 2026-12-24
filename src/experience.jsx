import { experience } from './data';

export default function Experience() {
  return (
    <section id="experience" className="py-16">

      {/* Section heading */}
      <div className="mb-16">
        <p className="mb-3 font-mono text-sm uppercase tracking-widest text-cyan-400">
          What I have done so far
        </p>

        <h2 className="text-4xl font-bold text-white md:text-5xl">
          Work Experience
        </h2>

        <p className="mt-4 max-w-2xl leading-7 text-slate-400">
          My professional journey, the teams I've worked with,
          and the contributions I've made along the way.
        </p>
      </div>

      {/* Timeline */}
      <div className="relative">

        {/* Central timeline line */}
        <div className="absolute bottom-0 left-3 top-0 w-[2px] bg-gradient-to-b from-cyan-400 via-sky-500 to-transparent md:left-1/2 md:-translate-x-1/2" />

        <div className="space-y-12 md:space-y-20">

          {experience.map((job, index) => (
            <article
              key={job.company}
              className="relative grid grid-cols-1 pl-10 md:grid-cols-[1fr_64px_1fr] md:pl-0"
            >

              {/* Experience card */}
              <div
                className={`min-w-0 rounded-2xl border border-sky-400/20 bg-slate-900/80 p-5 shadow-[0_0_35px_#0ea5e91a] transition duration-300 hover:-translate-y-1 hover:border-cyan-400/60 hover:shadow-[0_0_40px_#06b6d433] md:p-7 ${
                  index % 2 === 0
                    ? 'md:col-start-1'
                    : 'md:col-start-3'
                }`}
              >

                {/* Company and role */}
                <div className="mb-5">

                  <h3 className="text-xl font-bold text-white md:text-2xl">
                    {job.role}
                  </h3>

                  <p className="mt-2 font-semibold text-cyan-400">
                    {job.company}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-3 text-xs text-slate-400">
                    <span>{job.period}</span>
                    <span>•</span>
                    <span>{job.location}</span>
                  </div>

                </div>

                {/* Responsibilities */}
                <div className="space-y-3">

                  <h4 className="text-xs font-bold uppercase tracking-widest text-slate-500">
                    Key Responsibilities & Achievements
                  </h4>

                  <ul className="space-y-3">
                    {job.description.map((item, i) => (
                      <li
                        key={i}
                        className="flex gap-3 text-sm leading-6 text-slate-300"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />

                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                </div>

                {/* Technologies */}
                <div className="mt-6 border-t border-slate-700/70 pt-5">

                  <h4 className="mb-3 text-xs font-bold uppercase tracking-widest text-slate-500">
                    Tools & Technologies
                  </h4>

                  <div className="flex flex-wrap gap-2">
                    {job.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-cyan-400/20 bg-cyan-400/5 px-3 py-1.5 text-xs text-cyan-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                </div>

              </div>

              {/* Timeline marker */}
              <div className="absolute left-[-1px] top-6 z-10 flex h-8 w-8 items-center justify-center rounded-full border-2 border-cyan-400 bg-slate-950 text-xs font-bold text-cyan-300 shadow-[0_0_20px_#06b6d455] md:relative md:left-auto md:top-0 md:col-start-2 md:row-start-1 md:mx-auto md:mt-6 md:h-12 md:w-12 md:text-base">
                {job.initials}
              </div>

            </article>
          ))}

        </div>

      </div>

    </section>
  );
}