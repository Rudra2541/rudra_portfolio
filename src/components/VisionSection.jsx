import { motion } from "framer-motion";

function VisionSection() {
  return (
    <div className="grid lg:grid-cols-[1.3fr_1fr] gap-8">

      {/* LEFT SIDE */}
      <motion.div
        whileHover={{ y: -6 }}
        className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur-xl p-10"
      >

        {/* Glow */}
        <div className="absolute top-[-100px] right-[-100px] w-[260px] h-[260px] bg-indigo-500/10 rounded-full blur-3xl" />

        <div className="relative z-10">

          <p className="uppercase tracking-[0.3em] text-sm text-indigo-300 mb-4">
            Systems Thinking & Future Vision
          </p>

          <h3 className="text-5xl md:text-6xl font-bold leading-[1.05] tracking-tight">
            Technology should deepen human understanding and not replace it.
          </h3>

          <p className="mt-10 text-lg text-gray-300 leading-relaxed">
            I’m interested in building intelligent systems that feel more
            emotionally aware, explainable, immersive, and human-centred.
            My long-term vision lies at the intersection of AI,
            interaction design, storytelling, behavioural understanding,
            and thoughtful digital experiences.
          </p>

          <p className="mt-6 text-gray-400 leading-relaxed">
            Rather than treating technology purely as automation,
            I see it as a medium for communication, accessibility,
            creativity, collective intelligence, and deeper human connection.
          </p>

        </div>

      </motion.div>

      {/* RIGHT SIDE */}
      <div className="space-y-5">

        {[
          {
            title: "Human-AI Symbiosis",
            description:
              "Designing systems where humans and intelligent models collaborate rather than compete.",
          },
          {
            title: "Emotionally Intelligent Interfaces",
            description:
              "Creating calmer, more intuitive, and emotionally aware digital experiences.",
          },
          {
            title: "Interactive Intelligence",
            description:
              "Blending storytelling, data, interaction, and AI into immersive systems.",
          },
          {
            title: "Behaviour & Cognitive Systems",
            description:
              "Exploring how technology influences perception, identity, attention, and behaviour.",
          },
        ].map((item, index) => (
          <motion.div
            key={index}
            whileHover={{ x: 6 }}
            className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6"
          >

            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-violet-500/5 pointer-events-none" />

            <div className="relative z-10">

              <h4 className="text-xl font-semibold text-white">
                {item.title}
              </h4>

              <p className="mt-3 text-gray-400 leading-relaxed text-sm">
                {item.description}
              </p>

            </div>

          </motion.div>
        ))}

      </div>

    </div>
  );
}

export default VisionSection;