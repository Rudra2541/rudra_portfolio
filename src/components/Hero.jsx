import { motion } from "framer-motion";

function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#050816] text-white flex items-center justify-center px-6">

        {/* Background Glow */}
        {/* Gradient Atmosphere */}
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-violet-500/20 rounded-full blur-3xl" />

        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-cyan-500/20 rounded-full blur-3xl" />

        <div className="absolute top-[40%] left-[50%] w-[300px] h-[300px] bg-emerald-500/10 rounded-full blur-3xl" />
        {/* Ambient Particles */}
        <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
            <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white/20 rounded-full"
            animate={{
                y: [0, -20, 0],
                opacity: [0.2, 0.6, 0.2],
            }}
            transition={{
                duration: 3 + i % 5,
                repeat: Infinity,
                ease: "easeInOut",
            }}
            style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
            }}
            />
        ))}
        </div>
        {/* Main Content */}
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="relative z-10 text-center max-w-5xl"
            >
            <p className="uppercase tracking-[0.35em] text-sm text-violet-300 mb-5">
                Data Engineer • Applied AI Developer • Interactive Storyteller
            </p>

            <h1 className="text-5xl sm:text-6xl md:text-8xl font-bold leading-[0.95] tracking-tight text-white drop-shadow-[0_0_25px_rgba(139,92,246,0.25)]">
                Rudra Tambe
            </h1>

            <p className="mt-8 text-base sm:text-lg md:text-2xl text-gray-300 leading-relaxed max-w-3xl mx-auto px-2">
                Building immersive, human-centred systems through data engineering,
                AI, storytelling, and interactive digital experiences.
            </p>

            <p className="mt-6 text-sm sm:text-base text-gray-500 tracking-wide max-w-2xl mx-auto leading-relaxed">
                Focused on intelligent systems, cinematic interfaces,
                human behaviour, and emotionally aware technology.
            </p>
        </motion.div>
    </section>
  );
}

export default Hero;