import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row">

      {/* LEFT SIDE */}
      <motion.div
        initial={{ opacity: 0, x: -80 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="w-full lg:w-1/2 bg-[#e9dfcf] flex flex-col justify-center px-8 sm:px-16 lg:px-24 py-16 lg:py-0"
      >
        {/* Cursive */}
        <h2
          className="text-4xl sm:text-5xl lg:text-6xl text-black"
          style={{ fontFamily: "'Allura', cursive" }}
        >
          introducing
        </h2>

        {/* Heading */}
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-wider -mt-3">
          ABOUT ME
        </h1>

        {/* Paragraph */}
        <p className="mt-6 text-gray-700 max-w-md leading-relaxed text-sm sm:text-base">
          Lorem ipsum dolor sit amet, consectetur adipiscing
          elit, sed do eiusmod tempor incididunt ut labore et
          dolore magna aliqua.
        </p>
      </motion.div>

      {/* RIGHT SIDE */}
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

          {/* Overlay Card */}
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
