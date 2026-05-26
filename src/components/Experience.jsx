import { motion } from "framer-motion";

import {
  FaBriefcase,
  FaCode,
  FaBug,
  FaLaptopCode,
} from "react-icons/fa";

function Experience() {
  const experiencePoints = [
    {
      icon: <FaCode />,
      text:
        "Engineered real-world software applications using Java, Python, MySQL, and React.js while following modern development practices.",
    },

    {
      icon: <FaBriefcase />,
      text:
        "Collaborated with development teams in an Agile environment to build scalable and responsive web applications.",
    },

    {
      icon: <FaBug />,
      text:
        "Conducted manual testing workflows, identified application bugs, and improved overall software stability and deployment quality.",
    },

    {
      icon: <FaLaptopCode />,
      text:
        "Built responsive user interfaces using HTML5, CSS3, JavaScript, and optimized front-end performance for enhanced user experience.",
    },
  ];

  return (
    <section
      id="experience"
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
            Experience
          </h2>

          <p className="text-gray-400 mt-4 text-base sm:text-lg max-w-3xl mx-auto leading-7">
            Professional internship experience with hands-on
            full-stack development, testing, and modern web technologies.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="relative">
          
          {/* Timeline Line */}
          <div className="hidden md:block absolute left-8 top-0 w-1 h-full bg-cyan-500/30 rounded-full"></div>

          {/* Experience Card */}
          <motion.div
            whileHover={{
              y: -5,
            }}
            transition={{
              duration: 0.3,
            }}
            className="relative md:ml-20 bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-2xl hover:border-cyan-400 hover:shadow-cyan-500/20 transition duration-300"
          >
            {/* Timeline Dot */}
            <div className="hidden md:flex absolute -left-[72px] top-10 w-14 h-14 bg-cyan-500 rounded-full items-center justify-center text-2xl shadow-lg">
              <FaBriefcase />
            </div>

            {/* Top Section */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              
              {/* Left Content */}
              <div>
                
                <h3 className="text-2xl sm:text-3xl font-bold leading-tight">
                  Java & Python Full Stack Intern
                </h3>

                <p className="text-cyan-400 text-base sm:text-lg mt-3">
                  Kodnest Technologies • Bengaluru, Karnataka
                </p>
              </div>

              {/* Duration */}
              <div className="bg-slate-800 border border-slate-700 px-5 py-3 rounded-2xl text-gray-300 text-sm sm:text-base w-fit">
                Sep 2025 – May 2026
              </div>
            </div>

            {/* Experience Points */}
            <div className="mt-10 space-y-8">
              
              {experiencePoints.map((point, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 sm:gap-5"
                >
                  {/* Icon */}
                  <div className="text-cyan-400 text-xl sm:text-2xl mt-1 flex-shrink-0">
                    {point.icon}
                  </div>

                  {/* Text */}
                  <p className="text-gray-300 leading-7 sm:leading-8 text-base sm:text-lg">
                    {point.text}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

export default Experience;