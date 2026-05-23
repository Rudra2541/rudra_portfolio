import { motion } from "framer-motion";

function Section({
  id,
  title,
  subtitle,
  accent,
  symbol,
  children,
}) {
  return (
    <section
      id={id}
      className="relative min-h-screen px-6 py-24 md:py-32 overflow-hidden bg-[#050816] text-white border-t border-white/5"
    >

      {/* Ambient Accent Glow */}
      <div
        className={`absolute top-1/4 left-[-100px] w-[300px] h-[300px] rounded-full blur-3xl opacity-20 ${accent}`}
      />

      {/* Large Background Chakra Symbol */}
      <motion.img
        src={symbol}
        alt="chakra symbol"
        animate={{
          rotate: 360,
          y: [0, -20, 0],
        }}
        transition={{
          rotate: {
            duration: 80,
            repeat: Infinity,
            ease: "linear",
          },
          y: {
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          },
        }}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] md:w-[700px] opacity-10 pointer-events-none"
      />

      {/* Content */}
      <motion.div
        initial={{
          opacity: 0,
          y: 80,
          filter: "blur(12px)",
        }}
        whileInView={{
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
        }}
        transition={{
          duration: 1.2,
          ease: [0.22, 1, 0.36, 1],
        }}
        viewport={{ once: true, amount: 0.15 }}
        className="relative z-10 max-w-6xl mx-auto"
      >

        {/* Section Header */}
        <div className="mb-20">

          <p className="uppercase tracking-[0.35em] text-sm text-gray-400 mb-4">
            Chakra Section
          </p>

          <div className="flex items-center gap-6 flex-wrap">

            {/* Small Chakra Symbol */}
            <div className="w-16 h-16 md:w-20 md:h-20 opacity-100 brightness-150 contrast-125">

              <img
                src={symbol}
                alt="chakra symbol"
                className="w-full h-full object-contain"
              />

            </div>

            {/* Section Title */}
            <h2 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight leading-tight">
              {title}
            </h2>

          </div>

          <p className="mt-6 text-gray-400 text-lg max-w-2xl leading-relaxed">
            {subtitle}
          </p>

        </div>

        {/* Section Content */}
        <div>
          {children}
        </div>

      </motion.div>

    </section>
  );
}

export default Section;