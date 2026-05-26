import { motion } from "framer-motion";

import {
  FaJava,
  FaPython,
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaGitAlt,
} from "react-icons/fa";

import {
  SiSpringboot,
  SiMysql,
  SiPostman,
  SiMongodb,
} from "react-icons/si";

function Skills() {
  const skills = [
    {
      name: "Java",
      icon: <FaJava />,
    },

    {
      name: "Python",
      icon: <FaPython />,
    },

    {
      name: "React.js",
      icon: <FaReact />,
    },

    {
      name: "JavaScript",
      icon: <FaJsSquare />,
    },

    {
      name: "HTML5",
      icon: <FaHtml5 />,
    },

    {
      name: "CSS3",
      icon: <FaCss3Alt />,
    },

    {
      name: "Spring Boot",
      icon: <SiSpringboot />,
    },

    {
      name: "MySQL",
      icon: <SiMysql />,
    },

    {
      name: "MongoDB",
      icon: <SiMongodb />,
    },

    {
      name: "Git & GitHub",
      icon: <FaGitAlt />,
    },

    {
      name: "Manual Testing",
      icon: "🧪",
    },

    {
      name: "Postman",
      icon: <SiPostman />,
    },
  ];

  return (
    <section
      id="skills"
      className="py-20 px-6 md:px-12 lg:px-16 bg-slate-900 overflow-hidden"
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
            Skills
          </h2>

          <p className="text-gray-400 mt-4 text-base sm:text-lg max-w-3xl mx-auto leading-7">
            Technologies and tools I use to build secure,
            scalable, and modern full-stack web applications.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
          
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              whileHover={{
                scale: 1.05,
              }}
              transition={{
                duration: 0.3,
              }}
              className="bg-slate-800 border border-slate-700 rounded-3xl p-6 sm:p-8 flex flex-col items-center justify-center shadow-xl hover:border-cyan-400 hover:shadow-cyan-500/20 transition duration-300 min-h-[220px]"
            >
              {/* Icon */}
              <div className="text-5xl sm:text-6xl text-cyan-400 mb-5 flex items-center justify-center">
                {skill.icon}
              </div>

              {/* Skill Name */}
              <h3 className="text-lg sm:text-xl font-semibold text-center leading-7">
                {skill.name}
              </h3>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

export default Skills;