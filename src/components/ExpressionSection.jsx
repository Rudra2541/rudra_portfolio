import { motion } from "framer-motion";

function ExpressionSection() {
  return (
    <div className="grid lg:grid-cols-[1.4fr_1fr] gap-8">

      {/* LEFT — MAIN EXPRESSION BLOCK */}
      <motion.div
        whileHover={{ y: -6 }}
        className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur-xl p-10"
      >

        {/* Glow */}
        <div className="absolute top-[-100px] left-[-100px] w-[260px] h-[260px] bg-cyan-400/10 rounded-full blur-3xl" />

        <div className="relative z-10">

          <p className="uppercase tracking-[0.3em] text-sm text-cyan-300 mb-4">
            Narrative Systems & Digital Expression
          </p>

          <h3 className="text-4xl md:text-5xl font-bold leading-tight">
            Storytelling Through Media, Design & Human Emotion
          </h3>

          <p className="mt-8 text-lg text-gray-300 leading-relaxed">
            Exploring content creation, cinematic pacing,
            digital storytelling, performance arts, and emotionally
            engaging communication across interactive and visual mediums.
          </p>

          <p className="mt-6 text-gray-400 leading-relaxed">
            Interested in how narrative structure, visual language,
            internet culture, and emotional resonance shape
            digital experiences, identity, and collective attention.
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-3 mt-10">

            {[
              "Content Creation",
              "Digital Storytelling",
              "Visual Communication",
              "Performing Arts",
              "Cinematic Design",
              "Narrative Thinking",
            ].map((item, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -2 }}
                className="border border-white/10 bg-white/5 rounded-full px-5 py-3 text-sm text-gray-200"
              >
                {item}
              </motion.div>
            ))}

          </div>

        </div>

      </motion.div>

      {/* RIGHT — ANALYTICAL / CULTURAL BLOCK */}
      <motion.div
        whileHover={{ y: -6 }}
        className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur-xl p-8"
      >

        {/* Glow */}
        <div className="absolute bottom-[-80px] right-[-80px] w-[220px] h-[220px] bg-violet-500/10 rounded-full blur-3xl" />

        <div className="relative z-10">

          <p className="uppercase tracking-[0.3em] text-sm text-violet-300 mb-4">
            Research, Culture & Behaviour
          </p>

          <h3 className="text-3xl font-semibold leading-snug">
            Human Behaviour, Trends & Cultural Analysis
          </h3>

          <p className="mt-6 text-gray-300 leading-relaxed">
            Deep interest in historical patterns, behavioural psychology,
            internet culture, pop culture evolution, trend analysis,
            and the ways narratives influence collective human behaviour.
          </p>

          <div className="mt-10 space-y-4">

            {[
              "Historical Analysis",
              "Pop Culture Evolution",
              "Behavioural Psychology",
              "Internet & Media Culture",
              "Trend Forecasting",
              "Communication Systems",
            ].map((item, index) => (
              <motion.div
                key={index}
                whileHover={{ x: 6 }}
                className="border border-white/10 bg-white/5 rounded-2xl px-5 py-4 text-gray-200"
              >
                {item}
              </motion.div>
            ))}

          </div>

        </div>

      </motion.div>

    </div>
  );
}

export default ExpressionSection;