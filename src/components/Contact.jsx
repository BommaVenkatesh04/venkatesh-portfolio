import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaLinkedin,
  FaGithub,
} from "react-icons/fa";

function Contact() {

  //  handle submit
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Send Message feature is coming soon!");
  };

  return (
    <section
      id="contact"
      className="py-20 px-6 md:px-16 bg-slate-900"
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
            Contact Me
          </h2>

          <p className="text-gray-400 mt-4 text-lg">
            Feel free to connect with me for opportunities,
            collaborations, or project discussions.
          </p>
        </div>

        {/* Contact Container */}
        <div className="grid md:grid-cols-2 gap-10">

          {/* Left Side */}
          <div className="bg-slate-800 p-8 rounded-2xl shadow-xl">

            <h3 className="text-3xl font-semibold text-cyan-400 mb-8">
              Get In Touch
            </h3>

            {/* Email */}
            <div className="flex items-center gap-4 mb-6">
              <div className="bg-cyan-500 p-4 rounded-xl text-xl">
                <FaEnvelope />
              </div>

              <div>
                <h4 className="font-semibold">Email</h4>
                <p className="text-gray-300 break-all">
                  bommavenkatesh2606@gmail.com
                </p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-center gap-4 mb-6">
              <div className="bg-cyan-500 p-4 rounded-xl text-xl">
                <FaPhoneAlt />
              </div>

              <div>
                <h4 className="font-semibold">Phone</h4>
                <p className="text-gray-300">
                  +91 6300201116
                </p>
              </div>
            </div>

            {/* Location */}
            <div className="flex items-center gap-4 mb-6">
              <div className="bg-cyan-500 p-4 rounded-xl text-xl">
                <FaMapMarkerAlt />
              </div>

              <div>
                <h4 className="font-semibold">Location</h4>
                <p className="text-gray-300">
                  Hyderabad, India
                </p>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-5 mt-10">

              <a
                href="https://www.linkedin.com/in/bomma-venkatesh/"
                target="_blank"
                rel="noreferrer"
                className="bg-cyan-500 hover:bg-cyan-600 transition duration-300 p-4 rounded-xl text-2xl"
              >
                <FaLinkedin />
              </a>

              <a
                href="https://github.com/BommaVenkatesh04"
                target="_blank"
                rel="noreferrer"
                className="bg-cyan-500 hover:bg-cyan-600 transition duration-300 p-4 rounded-xl text-2xl"
              >
                <FaGithub />
              </a>
            </div>
          </div>

          {/* Right Side Form */}
          <div className="bg-slate-800 p-8 rounded-2xl shadow-xl">

            <form className="space-y-6" onSubmit={handleSubmit}>

              {/* Name */}
              <div>
                <label className="block mb-2 font-semibold">
                  Your Name
                </label>

                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full p-4 rounded-xl bg-slate-900 border border-slate-700 focus:outline-none focus:border-cyan-400"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block mb-2 font-semibold">
                  Your Email
                </label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full p-4 rounded-xl bg-slate-900 border border-slate-700 focus:outline-none focus:border-cyan-400"
                />
              </div>

              {/* Message */}
              <div>
                <label className="block mb-2 font-semibold">
                  Message
                </label>

                <textarea
                  rows="6"
                  placeholder="Write your message..."
                  className="w-full p-4 rounded-xl bg-slate-900 border border-slate-700 focus:outline-none focus:border-cyan-400"
                ></textarea>
              </div>

              {/* Button */}
              <button
                type="submit"
                className="w-full bg-cyan-500 hover:bg-cyan-600 transition duration-300 py-4 rounded-xl text-lg font-semibold"
              >
                Send Message
              </button>

            </form>
          </div>

        </div>
      </motion.div>
    </section>
  );
}

export default Contact;