import { motion } from "framer-motion";

import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

function Projects() {
  const projects = [
    {
      title: "SnapMart",
      image: "/projects/snapmart.png",
      description:
        "A secure full-stack e-commerce web application developed using Java, Spring Boot, and MySQL with role-based authentication and Razorpay payment integration.",
      technologies: [
        "Java",
        "Spring Boot",
        "MySQL",
        "HTML5",
        "CSS3",
        "JavaScript",
        "JWT",
        "Spring Security",
        "Razorpay",
      ],
      github: "https://github.com/BommaVenkatesh04",
      live: "#",
      status: "coming-soon",
    },

    {
      title: "RemindMe",
      image: "/projects/remindme.png",
      description:
        "Smart task management application built with React.js featuring reminders, alarms, task prioritization, category based organization, and dark/light mode support. Includes progress tracking to help users efficiently monitor and complete daily tasks.",
      technologies: ["React", "HTML5", "CSS3", "JavaScript"],
      github:
        "https://github.com/BommaVenkatesh04/RemindMe",
      live:
        "https://remind-52zeg6lzv-bommavenkatesh04s-projects.vercel.app/",
      status: "live",
    },

    {
      title: "Carbon Footprint Calculator",
      image: "/projects/carbon.png",
      description:
        "Interactive environmental impact calculator developed using Python and Streamlit to estimate personal carbon emissions with graphical visualizations.",
      technologies: ["Python", "Streamlit", "Data Visualization"],
      github: "https://github.com/BommaVenkatesh04",
      live: "#",
      status: "coming-soon",
    },
  ];

  return (
    <section
      id="projects"
      className="py-20 px-6 md:px-12 lg:px-16 bg-slate-950 overflow-hidden"
    >
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="max-w-7xl mx-auto"
      >
        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
            Projects
          </h2>

          <p className="text-gray-400 mt-4 text-base sm:text-lg max-w-3xl mx-auto leading-7">
            Some of my featured full-stack and frontend projects built using modern technologies and responsive UI design.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8 lg:gap-10">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3 }}
              className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl hover:border-cyan-400 hover:shadow-cyan-500/20 transition duration-300 flex flex-col"
            >
              {/* Image */}
              <div className="overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-52 sm:h-60 object-cover hover:scale-105 transition duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-6 sm:p-8 flex flex-col flex-grow">
                <h3 className="text-2xl font-bold">{project.title}</h3>

                <p className="text-gray-400 mt-5 text-sm sm:text-base flex-grow">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-3 mt-6">
                  {project.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="bg-cyan-500/10 text-cyan-400 px-4 py-2 rounded-full text-sm border border-cyan-500/30"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 mt-8">
                  {/* GitHub */}
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 bg-slate-800 hover:bg-cyan-500 transition duration-300 px-5 py-3 rounded-xl font-medium"
                  >
                    <FaGithub />
                    GitHub
                  </a>

                  {/* Live Demo */}
                  {project.status === "live" ? (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-center gap-2 border border-cyan-400 hover:bg-cyan-500 transition duration-300 px-5 py-3 rounded-xl font-medium"
                    >
                      <FaExternalLinkAlt />
                      Live Demo
                    </a>
                  ) : (
                    <button
                      disabled
                      className="flex items-center justify-center gap-2 border border-gray-600 text-gray-400 px-5 py-3 rounded-xl font-medium cursor-not-allowed opacity-60"
                    >
                      Coming Soon
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

export default Projects;