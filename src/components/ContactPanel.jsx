import { motion } from "framer-motion";

function ContactPanel() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
      className="relative overflow-hidden rounded-[3rem] border border-white/10 bg-white/5 backdrop-blur-xl px-8 py-24 md:px-16 text-center"
    >

      {/* Background Atmosphere */}
      <div className="absolute inset-0 pointer-events-none">

        <div className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-violet-500/20 rounded-full blur-3xl" />

        <div className="absolute bottom-[-100px] right-[-100px] w-[300px] h-[300px] bg-cyan-500/20 rounded-full blur-3xl" />

      </div>

      <div className="relative z-10 max-w-5xl mx-auto">

        <p className="uppercase tracking-[0.35em] text-sm text-violet-300 mb-6">
          Let’s Connect
        </p>

        <h2 className="text-4xl sm:text-5xl md:text-7xl font-bold leading-[1.05] tracking-tight">
          Let’s build thoughtful
          <br />
          digital experiences together.
        </h2>

        <p className="mt-10 text-lg md:text-xl text-gray-300 leading-relaxed max-w-3xl mx-auto">
          Currently exploring opportunities across data engineering,
          AI systems, creative technology, immersive storytelling,
          and human-centred digital experiences.
        </p>

        {/* CTA Button */}
        <motion.a
          href="mailto:rudratambe@gmail.com"
          whileHover={{
            scale: 1.05,
          }}
          whileTap={{
            scale: 0.98,
          }}
          className="inline-flex items-center justify-center mt-14 px-10 py-5 rounded-full bg-violet-500 hover:bg-violet-400 transition-all text-lg font-medium shadow-2xl shadow-violet-500/30"
        >
          Get In Touch
        </motion.a>

        {/* Contact Links */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-5 md:gap-6 mt-14 text-gray-400 text-sm md:text-base">

          <a
            href="tel:+447721664820"
            className="hover:text-white transition-colors"
          >
            +44 7721 664820
          </a>

          <span className="hidden md:block text-gray-600">•</span>

          <a
            href="mailto:rudratambe@gmail.com"
            className="hover:text-white transition-colors"
          >
            rudratambe@gmail.com
          </a>

          <span className="hidden md:block text-gray-600">•</span>

          <a
            href="https://www.linkedin.com/in/rudra-tambe"
            target="_blank"
            rel="noreferrer"
            className="hover:text-white transition-colors"
          >
            LinkedIn
          </a>

          <span className="hidden md:block text-gray-600">•</span>

          <a
            href="https://github.com/Rudra2541"
            target="_blank"
            rel="noreferrer"
            className="hover:text-white transition-colors"
          >
            GitHub
          </a>

        </div>

      </div>
    </motion.div>
  );
}

export default ContactPanel;