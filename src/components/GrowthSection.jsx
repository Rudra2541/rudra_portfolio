import { motion } from "framer-motion";

function GrowthSection() {
  return (
    <div className="grid lg:grid-cols-[1.2fr_1fr] gap-8">

      {/* LEFT SIDE */}
      <motion.div
        whileHover={{ y: -6 }}
        className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur-xl p-10"
      >

        {/* Glow */}
        <div className="absolute top-[-100px] left-[-100px] w-[260px] h-[260px] bg-yellow-300/10 rounded-full blur-3xl" />

        <div className="relative z-10">

          <p className="uppercase tracking-[0.3em] text-sm text-yellow-200 mb-4">
            Evolution Through Technology
          </p>

          <h3 className="text-5xl md:text-6xl font-bold leading-[1.05] tracking-tight">
            From software systems to intelligent digital experiences.
          </h3>

          <p className="mt-10 text-lg text-gray-300 leading-relaxed">
            My journey began in software development and enterprise systems,
            gradually evolving into data engineering, cloud platforms,
            machine learning, and human-centred AI experiences.
          </p>

          <p className="mt-6 text-gray-400 leading-relaxed">
            Over time, my interests expanded beyond infrastructure and analytics
            into storytelling, interaction design, immersive interfaces,
            and the emotional dimensions of technology.
          </p>

          <p className="mt-6 text-gray-400 leading-relaxed">
            Today, I’m particularly interested in combining engineering,
            AI, behavioural understanding, and visual communication
            to create systems that are both technically sophisticated
            and deeply human-focused.
          </p>

        </div>

      </motion.div>

      {/* RIGHT SIDE */}
      <div className="space-y-5">

        {[
          {
            title: "Leadership & Ownership",
            description:
              "Led the Services module during enterprise BI initiatives at Capgemini, coordinating across internal BI teams, clients, and multiple stakeholders.",
          },
          {
            title: "Cross-Disciplinary Learning",
            description:
              "Transitioned from software systems into cloud engineering, data science, AI workflows, and immersive digital experience design.",
          },
          {
            title: "Curiosity-Driven Growth",
            description:
              "Continuously exploring behavioural systems, storytelling, interaction design, and emerging technologies beyond traditional engineering.",
          },
          {
            title: "Systems & Communication",
            description:
              "Strong interest in bridging technical complexity with thoughtful communication, visual clarity, and human understanding.",
          },
        ].map((item, index) => (
          <motion.div
            key={index}
            whileHover={{ x: 6 }}
            className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6"
          >

            <div className="absolute inset-0 bg-gradient-to-br from-yellow-300/5 to-orange-400/5 pointer-events-none" />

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

export default GrowthSection;