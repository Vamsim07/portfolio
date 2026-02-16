import { motion } from "framer-motion";

export default function Skills() {
  const frontendSkills = [
    { name: "HTML5", color: "#E34F26" },
    { name: "CSS3", color: "#1572B6" },
    { name: "JavaScript", color: "#F7DF1E" },
    { name: "Tailwind CSS", color: "#38B2AC" },
    { name: "React", color: "#61DAFB" },
  ];

  const backendSkills = [
    { name: "Node.js", color: "#339933" },
    { name: "Express.js", color: "#000000" },
    { name: "MongoDB", color: "#47A248" },
  ];

  const stacks = [
    { name: "MERN Stack", skills: ["MongoDB", "Express.js", "React", "Node.js"] },
    { name: "MEAN Stack", skills: ["MongoDB", "Express.js", "Angular", "Node.js"] },
  ];

  return (
    <div className="min-h-screen mt-10 w-full bg-gray-50 flex flex-col items-center px-6 lg:px-16 py-16">
      
      <motion.h1
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="text-5xl sm:text-6xl lg:text-7xl font-extrabold mb-12 text-black"
      >
        My Skills
      </motion.h1>

      
      <motion.div
        initial={{ opacity: 0, x: -80 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="w-full max-w-5xl mb-12"
      >
        <h2 className="text-3xl font-bold mb-6 text-gray-800">Frontend</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
          {frontendSkills.map((skill) => (
            <div
              key={skill.name}
              className="bg-white shadow-md rounded-lg flex flex-col items-center justify-center py-6 hover:scale-105 transform transition-transform"
            >
              <span className="text-xl font-semibold mb-2" style={{ color: skill.color }}>
                {skill.name}
              </span>
              <div className="w-16 h-1 rounded-full" style={{ backgroundColor: skill.color }}></div>
            </div>
          ))}
        </div>
      </motion.div>

      
      <motion.div
        initial={{ opacity: 0, x: 80 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="w-full max-w-5xl mb-12"
      >
        <h2 className="text-3xl font-bold mb-6 text-gray-800">Backend</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-6">
          {backendSkills.map((skill) => (
            <div
              key={skill.name}
              className="bg-white shadow-md rounded-lg flex flex-col items-center justify-center py-6 hover:scale-105 transform transition-transform"
            >
              <span className="text-xl font-semibold mb-2" style={{ color: skill.color }}>
                {skill.name}
              </span>
              <div className="w-16 h-1 rounded-full" style={{ backgroundColor: skill.color }}></div>
            </div>
          ))}
        </div>
      </motion.div>

      
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="w-full max-w-5xl"
      >
        <h2 className="text-3xl font-bold mb-6 text-gray-800">Stacks</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {stacks.map((stack) => (
            <div
              key={stack.name}
              className="bg-[#e9dfcf] rounded-lg shadow-lg p-6 hover:scale-105 transform transition-transform"
            >
              <h3 className="text-2xl font-semibold mb-2">{stack.name}</h3>
              <ul className="list-disc list-inside text-gray-800">
                {stack.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
