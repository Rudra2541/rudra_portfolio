import { motion } from "framer-motion";

function ExperienceCard({
  role,
  company,
  duration,
  description,
  skills,
}) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md p-8 shadow-xl"
    >

      {/* Ambient Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 to-transparent pointer-events-none" />

      <div className="relative z-10">

        <p className="text-sm uppercase tracking-[0.25em] text-red-300 mb-4">
          {duration}
        </p>

        <h3 className="text-3xl font-semibold">
          {role}
        </h3>

        <p className="text-lg text-gray-400 mt-2">
          {company}
        </p>

        <p className="mt-6 text-gray-300 leading-relaxed">
          {description}
        </p>

        <div className="flex flex-wrap gap-3 mt-8">
          {skills.map((skill, index) => (
            <span
              key={index}
              className="px-4 py-2 rounded-full bg-white/10 text-sm text-gray-200 border border-white/10"
            >
              {skill}
            </span>
          ))}
        </div>

      </div>
    </motion.div>
  );
}

export default ExperienceCard;