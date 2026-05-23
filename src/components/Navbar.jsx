import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { HiOutlineMenuAlt3, HiX } from "react-icons/hi";

const sections = [
  { id: "foundations", label: "Root", color: "bg-red-400" },
  { id: "creativity", label: "Sacral", color: "bg-orange-400" },
  { id: "growth", label: "Solar", color: "bg-yellow-300" },
  { id: "heart", label: "Heart", color: "bg-emerald-400" },
  { id: "expression", label: "Throat", color: "bg-cyan-400" },
  { id: "vision", label: "Third Eye", color: "bg-indigo-400" },
  { id: "crown", label: "Crown", color: "bg-violet-400" },
];

function Navbar() {
  const [activeSection, setActiveSection] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sectionElements = sections.map((section) =>
        document.getElementById(section.id)
      );

      const scrollPosition = window.scrollY + 300;

      sectionElements.forEach((section) => {
        if (!section) return;

        if (
          scrollPosition >= section.offsetTop &&
          scrollPosition < section.offsetTop + section.offsetHeight
        ) {
          setActiveSection(section.id);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);

    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1 }}
      className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-black/20 border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <a
          href="#"
          className="text-sm uppercase tracking-[0.3em] text-gray-300 hover:text-white transition-colors duration-300"
        >
          RUDRA
        </a>
        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-2xl text-white"
        >
          {menuOpen ? <HiX /> : <HiOutlineMenuAlt3 />}
        </button>
        {/* Navigation */}
        <div className="hidden md:flex gap-6">
          {sections.map((section) => {
            const isActive = activeSection === section.id;

            return (
              <a
                key={section.id}
                href={`#${section.id}`}
                className={`group flex items-center gap-2 text-sm transition-all duration-300 ${
                  isActive
                    ? "text-white"
                    : "text-gray-400 hover:text-white"
                }`}
              >

                {/* Chakra Dot */}
                <motion.span
                  animate={{
                    scale: isActive ? 1.6 : 1,
                    opacity: isActive ? 1 : 0.7,
                  }}
                  transition={{ duration: 0.3 }}
                  className={`w-2 h-2 rounded-full ${section.color}`}
                />

                {section.label}

              </a>
            );
          })}
        </div>
        {/* Mobile Navigation */}
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden mt-6 flex flex-col gap-4 pb-6"
          >
            {sections.map((section) => {
              const isActive = activeSection === section.id;

              return (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center gap-3 text-sm transition-all ${
                    isActive
                      ? "text-white"
                      : "text-gray-400"
                  }`}
                >

                  <span
                    className={`w-2 h-2 rounded-full ${section.color}`}
                  />

                  {section.label}

                </a>
              );
            })}
          </motion.div>
        )}

      </div>
    </motion.nav>
  );
}

export default Navbar;