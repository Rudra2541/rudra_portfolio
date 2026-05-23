import { motion } from "framer-motion";

function PhilosophyPanel() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
      className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur-xl p-12"
    >

      {/* Ambient Glow */}
      <div className="absolute top-[-100px] right-[-100px] w-[250px] h-[250px] bg-violet-500/20 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-4xl">

        <p className="uppercase tracking-[0.35em] text-sm text-violet-300 mb-6">
          Philosophy & Perspective
        </p>

        <h3 className="text-3xl sm:text-4xl md:text-6xl font-bold leading-tight tracking-tight">
          Technology becomes more meaningful when it feels human.
        </h3>

        <p className="mt-10 text-lg md:text-xl text-gray-300 leading-relaxed">
          I’m interested in building systems that balance engineering,
          creativity, and emotional intelligence. My work is shaped by
          curiosity around human behaviour, mindfulness, interaction design,
          and the ways technology can create calmer, more thoughtful digital
          experiences.
        </p>

        <p className="mt-8 text-lg text-gray-400 leading-relaxed">
          Meditation and reflective thinking have deeply influenced the way I
          approach problem-solving, systems design, and creativity — helping me
          focus not only on functionality, but also on how technology feels to
          the people interacting with it.
        </p>

      </div>
    </motion.div>
  );
}

export default PhilosophyPanel;