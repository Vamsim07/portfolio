import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import { FaTwitter, FaLinkedin, FaInstagram, FaEnvelope, FaWhatsapp, FaGithub } from "react-icons/fa";

export default function Footer() {
  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Skills", path: "/skills" },
    { name: "Projects", path: "/projects" },
    { name: "Work Experience", path: "/work-experience" },
    { name: "Contact", path: "/contact" },
  ];
  const socialLinks = [
    { icon: <FaTwitter />, url: "https://x.com/Vamsim07" },
    { icon: <FaLinkedin />, url: "https://www.linkedin.com/in/vamsim07/" },
    { icon: <FaInstagram />, url: "https://www.instagram.com/come.wt_me/" },
    { icon: <FaEnvelope />, url: "mailto:vamsimamidi197@gmail.com" },
    { icon: <FaWhatsapp />, url: "https://wa.me/9948613515" },
    { icon: <FaGithub />, url: "https://github.com/Vamsim07" },

  ];

  return (
    <motion.footer
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="w-full bg-gradient-to-r from-[#e9dfcf] via-gray-200 to-gray-100 text-gray-800 py-10"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-16 flex flex-col md:flex-row justify-between items-center gap-6">

        <ul className="hidden md:flex space-x-8 text-gray-700 font-medium">
          {navLinks.map((link) => (
            <li key={link.name}>
              <NavLink
                to={link.path}
                className={({ isActive }) =>
                  isActive
                    ? "text-black font-bold transition-colors"
                    : "hover:text-black transition-colors"
                }
              >
                {link.name}
              </NavLink>
            </li>
          ))}
        </ul>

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

  
      <div className="mt-6 text-center text-gray-600 text-sm">
        © {new Date().getFullYear()} Vamsi Mamidi. All rights reserved.
      </div>
    </motion.footer>
  );
}
