import { motion, AnimatePresence } from "framer-motion";

function Loader({ loading }) {
  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2 }}
          className="fixed inset-0 z-[999] bg-[#050816] flex items-center justify-center overflow-hidden"
        >

          {/* Ambient Glow */}
          <div className="absolute w-[400px] h-[400px] bg-violet-500/20 rounded-full blur-3xl" />

          {/* Rotating Geometry */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute w-[180px] h-[180px] border border-violet-300/30 rounded-full"
          >
            <div className="absolute inset-4 border border-violet-300/20 rounded-full" />

            <div className="absolute inset-10 rotate-45 border border-violet-300/20" />
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="relative z-10 text-center"
          >

            <p className="uppercase tracking-[0.4em] text-sm text-violet-300 mb-6">
              Rudra Tambe
            </p>

            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
              Entering the Experience
            </h1>

          </motion.div>

        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default Loader;