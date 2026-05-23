import { motion } from "framer-motion";

import maskImg from "../assets/TheMask.png";
import mapsImg from "../assets/Invisiblemaps.png";
import shiftImg from "../assets/TheShift.png";
import questionImg from "../assets/TheQuestion.png";

import BRCADashImg from "../assets/BRCADash.png";
import LUADDashImg from "../assets/LUADDash.png";
import analyticsDashImg from "../assets/AnalyticsDash.png";
import clinicianFeedbackImg from "../assets/ClinicianFeedback.png";

function SpectrumCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
      className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur-xl p-10"
    >
      {/* Ambient Glow */}
      <div className="absolute top-[-80px] left-[-80px] w-[250px] h-[250px] bg-emerald-500/20 rounded-full blur-3xl" />

      <div className="relative z-10 grid md:grid-cols-2 gap-14 items-start">

        {/* LEFT SIDE */}
        <div>

          <p className="uppercase tracking-[0.3em] text-sm text-emerald-300 mb-4">
            Human-Centred Systems
          </p>

          <h3 className="text-4xl md:text-5xl font-bold leading-tight">
            Human-Centred Intelligence
          </h3>

          <p className="mt-8 text-lg text-gray-300 leading-relaxed">
            Exploring how AI, storytelling, interaction design,
            and immersive digital systems can create more accessible,
            emotionally aware, and human-focused experiences.
          </p>

          <p className="mt-6 text-gray-400 leading-relaxed">
            Through projects like DEVIANTS and a multimodal oncology AI
            research system, this work investigates neurodiversity,
            explainable AI, behavioural adaptation, accessibility,
            and the evolving relationship between intelligent systems
            and human identity.
          </p>

          {/* Principle Pills */}
          <div className="flex flex-wrap gap-3 mt-10">

            {[
              "Neurodiversity & Inclusion",
              "Human-AI Interaction",
              "Hybrid Intelligence",
              "Immersive UI design",
              "Natural Language Processing",
              "Data Cleaning",
              "Data Visualization",
              "Explainable AI",
              "Accessibility-First Systems",
              "Interactive Data Storytelling",
              "Emotionally Aware Interfaces",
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

        {/* RIGHT SIDE */}
        <div className="space-y-12">

          {/* DEVIANTS SECTION */}
          <div>

            <p className="uppercase tracking-[0.3em] text-xs text-violet-300 mb-4">
              Interactive Storytelling Experience
            </p>

            <h4 className="text-2xl font-semibold text-white mb-6">
              DEVIANTS
            </h4>

            <div className="grid grid-cols-2 gap-4">

              {[maskImg, mapsImg, shiftImg, questionImg].map((img, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.02 }}
                  className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5"
                >

                  <img
                    src={img}
                    alt="DEVIANTS"
                    className="w-full h-full object-contain bg-[#050816] transition-transform duration-700 hover:scale-[1.02]"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#050816]/60 to-transparent pointer-events-none" />

                </motion.div>
              ))}

            </div>

          </div>

          {/* MSc DISSERTATION SECTION */}
          <div>

            <p className="uppercase tracking-[0.3em] text-xs text-cyan-300 mb-4">
              MSc Dissertation
            </p>

            <h4 className="text-2xl font-semibold text-white mb-6">
              Multimodal Oncology AI Research System
            </h4>

            <motion.div
              whileHover={{ y: -4 }}
              className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur-xl p-6"
            >

              {/* Glow */}
              <div className="absolute top-[-60px] right-[-60px] w-[180px] h-[180px] bg-cyan-400/10 rounded-full blur-3xl" />

              <div className="relative z-10">

                <p className="text-gray-400 leading-relaxed text-sm">
                  Research exploring explainable AI, clinician feedback systems,
                  multimodal diagnostics, human-in-the-loop learning,
                  and intelligent healthcare decision support systems.
                </p>

                {/* Dissertation Images */}
                <div className="grid grid-cols-2 gap-3 mt-6">

                  {[
                    BRCADashImg,
                    LUADDashImg,
                    analyticsDashImg,
                    clinicianFeedbackImg,
                  ].map((img, index) => (
                    <motion.div
                      key={index}
                      whileHover={{ scale: 1.02 }}
                      className="overflow-hidden rounded-xl border border-white/10 bg-[#050816]"
                    >

                      <img
                        src={img}
                        alt="Oncology AI"
                        className="w-full h-full object-contain transition-transform duration-700 hover:scale-[1.02]"
                      />

                    </motion.div>
                  ))}

                </div>

              </div>

            </motion.div>

          </div>

        </div>

      </div>
    </motion.div>
  );
}

export default SpectrumCard;