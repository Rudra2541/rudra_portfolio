import { motion } from "framer-motion";

function CreativeCard({
  title,
  category,
  description,
  accent,
}) {
  return (
    <motion.div
      whileHover={{
        y: -10,
        scale: 1.02,
      }}
      transition={{ duration: 0.35 }}
      className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur-xl p-8 min-h-[340px]"
    >

      {/* Ambient Glow */}
      <div
        className={`absolute top-[-80px] right-[-80px] w-[220px] h-[220px] rounded-full blur-3xl opacity-20 ${accent}`}
      />

      <div className="relative z-10 flex flex-col justify-between h-full">

        <div>

          <p className="uppercase tracking-[0.3em] text-sm text-gray-400 mb-4">
            {category}
          </p>

          <h3 className="text-3xl font-semibold leading-tight text-white">
            {title}
          </h3>

          <p className="mt-6 text-gray-300 leading-relaxed">
            {description}
          </p>

        </div>

        {/* Bottom Accent Line */}
        <div className="mt-10 h-[1px] w-full bg-gradient-to-r from-white/20 to-transparent" />

      </div>
    </motion.div>
  );
}

export default CreativeCard;