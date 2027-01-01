import { motion } from "framer-motion";

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: "Portfolio",
      description:
        "Responsive personal portfolio with React and Tailwind CSS.",
      link: "https://vamsim07-portfolio.vercel.app",
    },
    {
      id: 2,
      title: "Harvest E-Commerce",
      description:
        "A responsive agricultural e-commerce website built using Angular, Bootstrap, HTML, and CSS. Users can browse harvest products, view product details, add products to their cart, place combo orders, and view their order history. Includes separate admin and user login functionality.\n\nDemo Login Credentials:\nAdmin: admin | Password: 12345\nUser: vamsi | Password: vam123",
      link: "https://anu-harvest-tau.vercel.app/",
    },
    {
      id: 3,
      title: "Detection of DDOS",
      description:
        "DDoS (Distributed Denial-of-Service) attack detection in Wireless Sensor Networks is a cybersecurity research topic focused on identifying and preventing malicious nodes from overwhelming network resources, disrupting communication, or exhausting sensor-node energy.",
      link: "https://github.com/Vamsim07/Detection-of-DDOS-in-WSN-using-ML",
    },
    {
      id: 4,
      title: "Beauty Parlour",
      description: "Client-side beauty parlour website built with React and Tailwind CSS, featuring a responsive design, interactive UI components, and smooth navigation for an enhanced user experience.",
      link: "https://beauty-parlour-opal.vercel.app",
    },
    {
      id: 5,
      title: "Social Media Clone",
      description: "MERN stack social app with real-time chat and posts.",
      link: "#",
    },
  ];

  return (
    <div className="min-h-screen w-full bg-gray-100 flex flex-col lg:flex-row overflow-hidden">

      
      <motion.div
        initial={{ opacity: 0, x: -80 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="w-full lg:w-1/2 flex flex-col justify-center 
                   px-8 sm:px-16 lg:px-24 py-16 lg:py-0"
      >
        <h2
          className="text-4xl sm:text-5xl lg:text-6xl"
          style={{ fontFamily: "'Allura', cursive" }}
        >
          My
        </h2>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-wider -mt-3">
          PROJECTS
        </h1>

        <p className="mt-6 text-gray-600 max-w-md text-sm sm:text-base leading-relaxed">
          Built a full-stack web application using HTML5, CSS3, Tailwind CSS, JavaScript, React, Node.js, Express and MongoDB, featuring a responsive and user-friendly interface, modular components, dynamic backend integration, and a focus on performance, scalability, and real-world usability.
        </p>
      </motion.div>

    
      <motion.div
        initial={{ opacity: 0, x: 80 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="w-full lg:w-1/2 flex items-center justify-center 
                   relative py-16 lg:py-0"
      >
        
        <div className="absolute rotate-12 bg-[#decbad]
                        w-[300px] sm:w-[450px] lg:w-[600px]
                        h-[350px] sm:h-[500px] lg:h-[700px]
                        rounded-lg"></div>

        
        <div className="relative 
                        h-[300px] sm:h-[350px] lg:h-[400px]
                        w-[90%] sm:w-[80%]
                        overflow-y-scroll scroll-smooth 
                        snap-y snap-mandatory">
          <div className="flex flex-col">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-center gap-6 sm:gap-10 
                           py-10 sm:py-12 snap-start"
              >
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold opacity-70">
                  {String(index + 1).padStart(2, "0")}
                </h1>

                <div>
                  <h3 className="text-lg sm:text-xl font-semibold">
                    {project.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-gray-600 mb-2">
                    {project.description}
                  </p>

                  <a
                    href={project.link}
                    className="text-blue-600 text-sm font-medium hover:underline"
                  >
                    View Project →
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
