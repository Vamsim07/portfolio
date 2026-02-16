import { motion } from "framer-motion";

export default function Contact() {
  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row bg-gray-50">

      
      <motion.div
        initial={{ opacity: 0, x: -80 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="w-full lg:w-1/2 bg-[#e9dfcf] flex flex-col justify-center px-8 sm:px-16 lg:px-24 py-16 lg:py-0"
      >
        <h2
          className="text-4xl sm:text-5xl lg:text-6xl text-black"
          style={{ fontFamily: "'Allura', cursive" }}
        >
          Get in Touch
        </h2>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-wider -mt-3">
          CONTACT ME
        </h1>

        <p className="mt-6 text-gray-700 max-w-md leading-relaxed text-sm sm:text-base">
          I’m always open to new opportunities, collaborations, or just a friendly chat!  
          Fill out the form or reach out via email or social media.
        </p>

        <div className="mt-6 space-y-2 text-gray-800 text-sm sm:text-base">
          <p><strong>Email:</strong> vamsimamidi197@gmail.com</p>
          <p><strong>Phone:</strong> +91 9948613515</p>
          <p><strong>Location:</strong> Kanuru, Vijayawada</p>
        </div>
      </motion.div>

      
      <motion.div
        initial={{ opacity: 0, x: 80 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="w-full lg:w-1/2 bg-white flex items-center justify-center py-16 lg:py-0"
      >
        <form className="w-full max-w-md bg-white shadow-lg rounded-lg p-8 space-y-6">
          <h3 className="text-2xl font-semibold text-gray-800 mb-4">Send a Message</h3>

          <div className="flex flex-col">
            <label htmlFor="name" className="text-gray-700 mb-1">Name</label>
            <input
              id="name"
              type="text"
              placeholder="Your Name"
              className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#e9dfcf]"
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="email" className="text-gray-700 mb-1">Email</label>
            <input
              id="email"
              type="email"
              placeholder="Your Email"
              className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#e9dfcf]"
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="message" className="text-gray-700 mb-1">Message</label>
            <textarea
              id="message"
              rows="5"
              placeholder="Your Message"
              className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#e9dfcf]"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-[#e9dfcf] text-black font-semibold py-3 rounded-md hover:bg-gray-300 transition-colors"
          >
            Send Message
          </button>
        </form>
      </motion.div>
    </div>
  );
}
