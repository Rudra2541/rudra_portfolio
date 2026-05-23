import { motion } from "framer-motion";

function ChakraSymbol({ color }) {
  return (
    <motion.div
      animate={{ rotate: 360 }}
      transition={{
        duration: 40,
        repeat: Infinity,
        ease: "linear",
      }}
      className="relative w-24 h-24"
    >

      {/* Outer Ring */}
      <div
        className={`absolute inset-0 rounded-full border ${color} opacity-40`}
      />

      {/* Middle Ring */}
      <div
        className={`absolute inset-3 rounded-full border ${color} opacity-30`}
      />

      {/* Inner Geometry */}
      <div
        className={`absolute inset-6 rotate-45 border ${color} opacity-40`}
      />

      {/* Core */}
      <div
        className={`absolute top-1/2 left-1/2 w-3 h-3 rounded-full ${color} -translate-x-1/2 -translate-y-1/2`}
      />
    </motion.div>
  );
}

export default ChakraSymbol;