import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowUp,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 py-10 px-6">
      
      <div className="max-w-6xl mx-auto">
        
        {/* Top Section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          
          {/* Left */}
          <div>
            <h2 className="text-3xl font-bold text-cyan-400">
              Bomma Venkatesh
            </h2>

            <p className="text-gray-400 mt-3 max-w-md">
              Full Stack Developer passionate about building
              scalable web applications and modern user experiences.
            </p>
          </div>

          {/* Right Social Icons */}
          <div className="flex gap-5">
            
            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/bomma-venkatesh/"
              target="_blank"
              rel="noreferrer"
              className="bg-slate-800 hover:bg-cyan-500 transition duration-300 p-4 rounded-xl text-2xl"
            >
              <FaLinkedin />
            </a>

            {/* GitHub */}
            <a
              href="https://github.com/BommaVenkatesh04"
              target="_blank"
              rel="noreferrer"
              className="bg-slate-800 hover:bg-cyan-500 transition duration-300 p-4 rounded-xl text-2xl"
            >
              <FaGithub />
            </a>

            {/* Email */}
            <a
              href="mailto:bommavenkatesh2606@gmail.com"
              className="bg-slate-800 hover:bg-cyan-500 transition duration-300 p-4 rounded-xl text-2xl"
            >
              <FaEnvelope />
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-800 my-8"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Copyright */}
          <p className="text-gray-400 text-center">
            © 2026 Bomma Venkatesh. All Rights Reserved.
          </p>

          {/* Back To Top */}
          <a
            href="#top"
            className="flex items-center gap-2 bg-cyan-500 hover:bg-cyan-600 transition duration-300 px-5 py-3 rounded-xl"
          >
            <FaArrowUp />
            Back to Top
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;