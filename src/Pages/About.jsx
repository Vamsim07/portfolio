import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row">

      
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
          introducing
        </h2>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-wider -mt-3">
          ABOUT ME
        </h1>

        <p className="mt-6 text-gray-700 max-w-md leading-relaxed text-sm sm:text-base">
          Hi! I’m <strong>Vamsi Mamidi</strong>, a passionate Full Stack Developer with a love for creating clean, efficient, and user-friendly digital experiences. I enjoy transforming ideas into functional applications and bringing creative solutions to life.<br></br>
          I have experience with <b>HTML5, CSS3, Tailwind CSS, Bootstrap, JavaScript, React, Node.js, Express and MongoDB </b>and I’m always eager to learn and explore new tools and techniques. When I’m not coding, I enjoy reading and designing digital art.<br></br>
          Let’s build something amazing together!
        </p>

        
        <a
          href="/path-to-your-cv.pdf"   // replace with actual CV file path
          download
          className="mt-8 bg-[#806f54] text-white font-semibold p-3 rounded-lg shadow-md hover:bg-gray-700 transition-colors w-[80px]"
        >
          Get CV
        </a>
      </motion.div>

     
      <motion.div
        initial={{ opacity: 0, x: 80 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="w-full lg:w-1/2 bg-gray-100 flex items-center justify-center py-16 lg:py-0 relative"
      >
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e"
            alt="Profile"
            className="w-[280px] sm:w-[350px] lg:w-[420px] h-[360px] sm:h-[450px] lg:h-[520px] object-cover shadow-xl"
          />

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            viewport={{ once: true }}
            className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 
                       bg-[#e9dfcf] px-6 sm:px-10 py-3 sm:py-4 shadow-md text-center"
          >
            <h3 className="text-lg sm:text-xl font-semibold">
              Adora Montminy
            </h3>
            <p className="text-gray-700 text-xs sm:text-sm">
              Graphic Designer
            </p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
