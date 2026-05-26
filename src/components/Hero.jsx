import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaDownload,
} from "react-icons/fa";

function Hero() {
  return (
    <section
      id="top"
      className="min-h-screen flex items-center justify-center bg-slate-950 px-6 md:px-16 py-20 overflow-hidden"
    >
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center"
      >
        {/* Left Content */}
        <div className="text-center md:text-left">
          
          {/* Small Heading */}
          <p className="text-cyan-400 text-lg mb-4">
            Hello, I’m
          </p>

          {/* Name */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight break-words">
            Bomma{" "}
            <span className="text-cyan-400">
              Venkatesh
            </span>
          </h1>

          {/* Role */}
          <h2 className="text-xl sm:text-2xl md:text-4xl font-semibold text-gray-300 mt-6">
            Full Stack Developer
          </h2>

          {/* Description */}
          <p className="text-gray-400 text-base sm:text-lg leading-7 sm:leading-8 mt-8 max-w-2xl mx-auto md:mx-0">
           Full Stack Developer skilled in Java, Python, and React.js, focused on building scalable web applications.
          Strong foundation in DSA with a problem-solving and optimization mindset.
          Passionate about writing clean, efficient, and production-ready code while continuously learning and improving.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap justify-center md:justify-start gap-5 mt-10">
            
            {/* Resume Button */}
            <a
              href="/resume.pdf"
              download
              className="flex items-center gap-3 bg-cyan-500 hover:bg-cyan-600 transition duration-300 px-6 py-3 rounded-2xl text-base md:text-lg font-semibold"
            >
              <FaDownload />
              Download Resume
            </a>

            {/* Contact Button */}
            <a
              href="#contact"
              className="border border-cyan-400 hover:bg-cyan-500 transition duration-300 px-6 py-3 rounded-2xl text-base md:text-lg font-semibold"
            >
              Contact Me
            </a>
          </div>

          {/* Social Icons */}
          <div className="flex justify-center md:justify-start gap-5 mt-10">
            
            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/bomma-venkatesh/"
              target="_blank"
              rel="noreferrer"
              className="bg-slate-800 hover:bg-cyan-500 transition duration-300 p-4 rounded-2xl text-2xl"
            >
              <FaLinkedin />
            </a>

            {/* GitHub */}
            <a
              href="https://github.com/BommaVenkatesh04"
              target="_blank"
              rel="noreferrer"
              className="bg-slate-800 hover:bg-cyan-500 transition duration-300 p-4 rounded-2xl text-2xl"
            >
              <FaGithub />
            </a>
          </div>
        </div>

        {/* Right Image */}
        <div className="flex justify-center mt-10 md:mt-0">
          <div className="relative">
            
            {/* Glow Effect */}
            <div className="absolute inset-0 bg-cyan-500 blur-3xl opacity-20 rounded-full"></div>

            {/* Profile Image */}
            <img
              src="/profile.png"
              alt="Bomma Venkatesh"
              className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-[380px] md:h-[380px] lg:w-[420px] lg:h-[420px] object-cover rounded-full border-8 border-cyan-400 shadow-2xl"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default Hero;