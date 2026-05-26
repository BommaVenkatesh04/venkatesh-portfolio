import { motion } from "framer-motion";

import {
  FaGraduationCap,
  FaSchool,
} from "react-icons/fa";

function Education() {
  const educationData = [
    {
      degree: "Master of Science (M.Sc.)",
      institution:
        "Bankatlal Badruka College For Information Technology",
      score: "CGPA: 7.65",
      year: "Passed 2025",
      icon: <FaGraduationCap />,
    },

    {
      degree: "Bachelor of Science (B.Sc.)",
      institution: "Government Degree College Malkajgiri",
      score: "CGPA: 8.61",
      year: "Passed 2023",
      icon: <FaGraduationCap />,
    },

    {
      degree: "Intermediate (12th Grade)",
      institution: "Government Junior College Bolarum",
      score: "59.4%",
      year: "Passed 2020",
      icon: <FaSchool />,
    },

    {
      degree: "SSC (10th Grade)",
      institution:
        "Z P High School Aliabad, Shameerpet, Medchal",
      score: "80%",
      year: "Passed 2018",
      icon: <FaSchool />,
    },
  ];

  return (
    <section
      id="education"
      className="py-16 sm:py-20 px-4 sm:px-6 md:px-10 lg:px-16 bg-slate-900 overflow-hidden"
    >
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="max-w-6xl mx-auto"
      >
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
            Education
          </h2>

          <p className="text-gray-400 mt-4 text-base sm:text-lg max-w-2xl mx-auto">
            My academic journey and educational qualifications.
          </p>
        </div>

        {/* Education Cards */}
        <div className="space-y-6 sm:space-y-8">
          {educationData.map((edu, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.01 }}
              className="bg-slate-800 border border-slate-700 rounded-2xl p-5 sm:p-8 shadow-xl hover:border-cyan-400 transition duration-300"
            >
              <div className="flex flex-col sm:flex-row items-start gap-5 sm:gap-6">
                
                {/* Icon */}
                <div className="bg-cyan-500 p-4 sm:p-5 rounded-2xl text-2xl sm:text-3xl flex-shrink-0">
                  {edu.icon}
                </div>

                {/* Content */}
                <div className="flex-1 w-full">
                  <h3 className="text-xl sm:text-2xl font-semibold text-white leading-snug">
                    {edu.degree}
                  </h3>

                  <p className="text-cyan-400 mt-2 text-base sm:text-lg leading-relaxed break-words">
                    {edu.institution}
                  </p>

                  <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2 sm:gap-6 mt-4">
                    <p className="text-gray-300 text-sm sm:text-base">
                      {edu.score}
                    </p>

                    <p className="text-gray-400 text-sm sm:text-base">
                      {edu.year}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

export default Education;