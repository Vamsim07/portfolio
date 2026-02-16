import { motion } from "framer-motion";

export default function Experience() {
  const experiences = [
    {
      id: 1,
      type: "Training",
      role: "MEAN Stack Developer Trainee",
      organization: "JP Morhans",
      duration: "3 Months",
      description:
        "Completed intensive MEAN stack training covering MongoDB, Express, Angular, and Node.js. Built mini full-stack projects to demonstrate applied skills.",
    },
    {
      id: 2,
      type: "Internship",
      role: "Web Developer Intern",
      organization: "Tech Solutions Ltd.",
      duration: "2 Months",
      description:
        "Developed responsive UI components using React and Tailwind CSS, integrated APIs, and collaborated with backend team.",
    },
    {
      id: 3,
      type: "Internship",
      role: "Cyber Security Intern",
      organization: "SecureNet",
      duration: "1 Month",
      description:
        "Performed penetration testing, vulnerability assessments, and prepared security reports for web applications.",
    },
    {
      id: 4,
      type: "Internship",
      role: "Cyber Security Intern",
      organization: "CyberSafe Labs",
      duration: "1 Month",
      description:
        "Monitored network security, conducted risk assessments, and assisted in implementing security policies.",
    },
  ];

  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row pt-20 lg:pt-0">

      {/* Left Side */}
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
          Introducing
        </h2>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-wider -mt-3">
          EXPERIENCE
        </h1>

        <p className="mt-6 text-gray-700 max-w-md leading-relaxed text-sm sm:text-base">
          These trainings and internships helped me gain hands-on experience in full-stack development and cybersecurity. Each role strengthened my professional skills and industry knowledge.
        </p>
      </motion.div>

      {/* Right Side */}
      <motion.div
        initial={{ opacity: 0, x: 80 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="w-full lg:w-1/2 flex flex-col items-center justify-start py-16 lg:py-0 px-8 sm:px-16 lg:px-24 relative"
      >
        <div className="relative w-full space-y-8 mt-50">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl shadow-xl p-6 hover:scale-105 transform transition-transform"
            >
              <span className="text-sm text-gray-500 font-medium">{exp.type}</span>
              <h3 className="text-lg sm:text-xl font-semibold mt-1">{exp.role}</h3>
              <p className="text-gray-600 font-medium mb-1">{exp.organization} • {exp.duration}</p>
              <p className="text-gray-700 text-sm sm:text-base">{exp.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
