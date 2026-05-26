import { motion } from "framer-motion";

function About() {
  return (
    <section
      id="about"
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
            About Me
          </h2>

          <p className="text-gray-400 mt-4 text-base sm:text-lg max-w-3xl mx-auto leading-7">
           Passionate Full Stack Developer focused on building scalable, secure, and real-world web applications.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          
          {/* Left Side Image */}
          <div className="flex justify-center">
            
            <div className="relative">
              
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-cyan-500 blur-3xl opacity-20 rounded-3xl"></div>

              {/* Profile Image */}
              <img
                src="/profile.png"
                alt="Bomma Venkatesh"
                className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-[420px] lg:h-[420px] object-cover rounded-3xl border-4 border-cyan-400 shadow-2xl"
              />
            </div>
          </div>

          {/* Right Side Content */}
          <div>
            
            {/* Role */}
            <h3 className="text-2xl sm:text-3xl font-semibold text-cyan-400 mb-6">
              Full Stack Developer
            </h3>

            {/* Description */}
            <div className="space-y-6 text-gray-300 leading-8 text-base sm:text-lg">
              
              <p>
                I am Bomma Venkatesh, a Full Stack Developer with hands-on experience in building responsive and scalable web applications using Java, Python, React.js, Spring Boot, and MySQL.
              </p>

              <p>
               I enjoy designing modern user interfaces, solving real-world problems, and building secure backend systems with clean, reliable, and efficient performance.
              </p>

              <p>
                My goal is to contribute to innovative projects,
                continuously improve my technical skills, and grow
                as a professional software developer.
              </p>
            </div>

            {/* Details Grid */}
            <div className="grid sm:grid-cols-2 gap-6 mt-10">
              
              <div className="bg-slate-800 border border-slate-700 rounded-2xl p-5">
                <h4 className="text-cyan-400 font-semibold mb-2">
                  Name
                </h4>

                <p className="text-gray-300">
                  Bomma Venkatesh
                </p>
              </div>

              <div className="bg-slate-800 border border-slate-700 rounded-2xl p-5">
                <h4 className="text-cyan-400 font-semibold mb-2">
                  Location
                </h4>

                <p className="text-gray-300">
                  Hyderabad, India
                </p>
              </div>

              <div className="bg-slate-800 border border-slate-700 rounded-2xl p-5">
                <h4 className="text-cyan-400 font-semibold mb-2">
                  Email
                </h4>

                <p className="text-gray-300 break-all">
                  bommavenkatesh2606@gmail.com
                </p>
              </div>

              <div className="bg-slate-800 border border-slate-700 rounded-2xl p-5">
                <h4 className="text-cyan-400 font-semibold mb-2">
                  Phone
                </h4>

                <p className="text-gray-300">
                  +91 6300201116
                </p>
              </div>
            </div>

            {/* Resume Button */}
            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center justify-center mt-10 bg-cyan-500 hover:bg-cyan-600 transition duration-300 px-8 py-4 rounded-2xl text-base sm:text-lg font-semibold shadow-lg hover:shadow-cyan-500/30"
            >
              Download Resume
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default About;