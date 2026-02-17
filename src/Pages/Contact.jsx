import { motion } from "framer-motion";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(null);

  // Handle input change
  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(null);

    try {
      const res = await fetch("/api/send", { // <-- Use relative path for Vercel
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setSuccess(true);
        setFormData({
          name: "",
          email: "",
          message: "",
        });
      } else {
        setSuccess(false);
      }
    } catch (error) {
      console.error("Error sending message:", error);
      setSuccess(false);
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row bg-gray-50">
      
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

      {/* Right Side Form */}
      <motion.div
        initial={{ opacity: 0, x: 80 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="w-full lg:w-1/2 bg-white flex items-center justify-center py-16 lg:py-0"
      >
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-md bg-white shadow-lg rounded-lg p-8 space-y-6"
        >
          <h3 className="text-2xl font-semibold text-gray-800 mb-4">
            Send a Message
          </h3>

          <div className="flex flex-col">
            <label htmlFor="name" className="text-gray-700 mb-1">Name</label>
            <input
              id="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your Name"
              required
              className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#e9dfcf]"
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="email" className="text-gray-700 mb-1">Email</label>
            <input
              id="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Your Email"
              required
              className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#e9dfcf]"
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="message" className="text-gray-700 mb-1">Message</label>
            <textarea
              id="message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              placeholder="Your Message"
              required
              className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#e9dfcf]"
            ></textarea>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#e9dfcf] font-semibold py-3 rounded-md"
          >
            {loading ? "Sending..." : "Send Message"}
          </button>

          {success === true && (
            <p className="text-green-600 text-sm">
              Message sent successfully!
            </p>
          )}

          {success === false && (
            <p className="text-red-600 text-sm">
              Failed to send message.
            </p>
          )}
        </form>
      </motion.div>
    </div>
  );
}
