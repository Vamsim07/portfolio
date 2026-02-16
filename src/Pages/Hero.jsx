import { motion } from "framer-motion";

export default function Hero() {
  return (
    <div className="relative min-h-screen bg-gray-100 flex items-center justify-center overflow-hidden px-6">

      {/* Top Right Light Circle */}
      <div className="absolute top-0 right-0 w-72 h-72 sm:w-96 sm:h-96 bg-[#e9dfcf] rounded-full"></div>

      {/* Bottom Right Light Circle */}
      <div className="absolute bottom-10 right-24 w-56 h-56 sm:w-80 sm:h-80 bg-[#e9dfcf] rounded-full"></div>

      {/* Brown Circle With Image */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="absolute left-6 sm:left-20 w-72 h-72 sm:w-[420px] sm:h-[420px] bg-[#7a4b24] rounded-full overflow-hidden shadow-xl"
      >
        <img
          src="https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e"
          alt="Profile"
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* TEXT CONTENT */}
      <div className="relative z-10 text-center">

        {/* Creative Script */}
        <motion.h2
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          style={{ fontFamily: "'Yesteryear', cursive" }}
          className="text-5xl sm:text-6xl lg:text-7xl"
        >
          creative
        </motion.h2>

        {/* PORTFOLIO */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl sm:text-7xl lg:text-8xl font-extrabold tracking-wide flex justify-center"
        >
          {/* OUTLINED POR */}
          <span className="text-transparent stroke-text">
            POR
          </span>

          {/* FILLED TFOLIO */}
          <span className="text-black">
            TFOLIO
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-4 text-lg tracking-wide"
        >
          By Donna Stroupe
        </motion.p>
      </div>
    </div>
  );
}
