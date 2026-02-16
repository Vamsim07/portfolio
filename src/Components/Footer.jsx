import { motion } from "framer-motion";
import { FaTwitter, FaLinkedin, FaInstagram, FaEnvelope, FaWhatsapp } from "react-icons/fa";

export default function Footer() {
  const navLinks = ["Home", "About", "Skills", "Projects", "Work Experience", "Contact"];
  const socialLinks = [
    { icon: <FaTwitter />, url: "https://twitter.com/" },
    { icon: <FaLinkedin />, url: "https://linkedin.com/" },
    { icon: <FaInstagram />, url: "https://instagram.com/" },
    { icon: <FaEnvelope />, url: "mailto:example@email.com" },
    { icon: <FaWhatsapp />, url: "https://wa.me/1234567890" },
  ];

  return (
    <motion.footer
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="w-full bg-gradient-to-r from-[#e9dfcf] via-gray-200 to-gray-100 text-gray-800 py-10"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-16 flex flex-col md:flex-row justify-between items-center gap-6">

        {/* Links */}
        <ul className="flex flex-wrap justify-center md:justify-start gap-6 text-gray-700 font-medium">
          {navLinks.map((link) => (
            <li key={link} className="hover:text-black cursor-pointer transition-colors">
              {link}
            </li>
          ))}
        </ul>

        {/* Social Icons */}
        <div className="flex gap-6 text-gray-700 text-xl">
          {socialLinks.map((social, idx) => (
            <a
              key={idx}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-black transition-colors"
            >
              {social.icon}
            </a>
          ))}
        </div>
      </div>

      {/* Copyright */}
      <div className="mt-6 text-center text-gray-600 text-sm">
        © {new Date().getFullYear()} Adora Montminy. All rights reserved.
      </div>
    </motion.footer>
  );
}
