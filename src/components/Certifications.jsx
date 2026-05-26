import { motion } from "framer-motion";
import {
  FaCertificate,
  FaAward,
} from "react-icons/fa";

function Certifications() {
  const certifications = [
    {
      title: "Microsoft Power BI (Data Visualization)",
      organization: "SanSah Innovations, Hyderabad",
      year: "Nov 2024",
    },

    {
      title: "Artificial Intelligence Fundamentals",
      organization: "IBM SkillsBuild",
      year: "Jun 2024",
    },

    {
      title: "Java Programming",
      organization: "Great Learning Academy",
      year: "Oct 2023",
    },

    {
      title: "Linux Operating System Fundamentals",
      organization: "Great Learning Academy",
      year: "Dec 2023",
    },

    {
      title: "HTML Attributes and Tags",
      organization: "Great Learning Academy",
      year: "Oct 2023",
    },
  ];

  return (
    <section
      id="certifications"
      className="py-20 px-6 md:px-16 bg-slate-950"
    >
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="max-w-6xl mx-auto"
      >
        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-bold">
            Certifications
          </h2>

          <p className="text-gray-400 mt-4 text-lg">
            Professional certifications and technical learning achievements.
          </p>
        </div>

        {/* Certification Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.03 }}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-xl hover:border-cyan-400 transition duration-300"
            >
              <div className="flex items-start gap-5">
                
                {/* Icon */}
                <div className="bg-cyan-500 p-4 rounded-xl text-2xl">
                  <FaCertificate />
                </div>

                {/* Content */}
                <div>
                  <h3 className="text-2xl font-semibold text-white">
                    {cert.title}
                  </h3>

                  <div className="flex items-center gap-2 mt-3 text-cyan-400">
                    <FaAward />
                    <span>{cert.organization}</span>
                  </div>

                  <p className="text-gray-400 mt-3">
                    Completed: {cert.year}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

export default Certifications;