import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import SmoothScroll from "./components/SmoothScroll";
import Section from "./components/Section";
import ExperienceCard from "./components/ExperienceCard";
import rootSymbol from "./assets/chakra/root.svg";
import sacralSymbol from "./assets/chakra/sacral.svg";
import solarSymbol from "./assets/chakra/solar.svg";
import heartSymbol from "./assets/chakra/heart.svg";
import throatSymbol from "./assets/chakra/throat.svg";
import thirdEyeSymbol from "./assets/chakra/third-eye.svg";
import crownSymbol from "./assets/chakra/crown.svg";
import VisionSection from "./components/VisionSection";
import SpectrumCard from "./components/SpectrumCard";
import CreativeCard from "./components/CreativeCard";
import PhilosophyPanel from "./components/PhilosophyPanel";
import ContactPanel from "./components/ContactPanel";
import CursorGlow from "./components/CursorGlow";
import { useEffect, useState } from "react";
import Loader from "./components/Loader";
import ExpressionSection from "./components/ExpressionSection";
import GrowthSection from "./components/GrowthSection";

function App() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);
  return (
    <>
    <Loader loading={loading} />
      <SmoothScroll />
      <CursorGlow />
      <Navbar />

      <main>

        <Hero />

        <Section
          id="foundations"
          title="Foundations"
          subtitle="A journey from engineering foundations to enterprise-scale data systems, applied AI, and human-centred technology."
          accent="bg-red-500"
          symbolColor="border-red-400"
          symbol={rootSymbol}
        >
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
            <ExperienceCard
              role="BE Information Technology"
              company="Savitribai Phule Pune University"
              duration="2018 — 2022"
              description="Built strong foundations in programming, software engineering, algorithms, databases, and systems thinking while developing an early interest in data and intelligent technologies."
              skills={[
                "Java & C++",
                "Python",
                "DBMS",
                "Algorithms",
                "Software Engineering",
                "Data Structures",
                "Cloud Computing",
                "High Performance Compouting"
              ]}
            />

            <ExperienceCard
              role="Data Engineer"
              company="Capgemini"
              duration="2022 — 2024"
              description="Worked on enterprise-scale data engineering and analytics systems, contributing to ETL pipelines, cloud-based data platforms, reporting workflows, and large-scale business intelligence initiatives."
              skills={[
                "Databricks",
                "Spark",
                "SQL",
                "GCP",
                "Informatica",
                "IICS",
                "Reporting tools",
                "Power BI",
              ]}
            />

            <ExperienceCard
              role="MSc Data Science & AI"
              company="University of Exeter"
              duration="2024 — 2025"
              description="Specialised in applied AI systems, machine learning, explainable analytics, and interactive human-centred technologies, culminating in a multimodal oncology AI research project."
              skills={[
                "Machine Learning & AI",
                "Python",
                "LLMs",
                "Nature Inspired Computing",
                "Streamlit",
                "Data Visualisation",
                "Data Governance"
              ]}
            />

          </div>
        </Section>

        <Section
          id="creativity"
          title="Creativity"
          subtitle="Blending storytelling, digital culture, cinematic interaction, and creative technology into immersive human experiences."
          accent="bg-orange-400"
          symbolColor="border-orange-400"
          symbol={sacralSymbol}
        >
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">

            <CreativeCard
              category="Immersive Experience Design"
              title="Cinematic UI & Interactive Storytelling"
              description="Designing atmospheric digital experiences that combine motion, pacing, interaction design, data storytelling, and cinematic visual systems to create emotionally engaging interfaces."
              accent="bg-orange-400"
            />

            <CreativeCard
              category="Content Creation & Media"
              title="Digital Narratives & Cultural Commentary"
              description="Exploring content creation through visual storytelling, analytical narratives, digital culture, internet behaviour, and emotionally engaging media experiences."
              accent="bg-amber-300"
            />

            <CreativeCard
              category="Research & Expression"
              title="History, Trends & Human Behaviour"
              description="Deep interest in historical patterns, pop culture evolution, behavioural psychology, performing arts, and the way narratives influence technology, identity, and collective human behaviour."
              accent="bg-red-400"
            />

          </div>
        </Section>

        <Section
          id="growth"
          title="Growth"
          subtitle="Leadership, evolution, and interdisciplinary growth across engineering, AI, storytelling, and human-centred systems."
          accent="bg-yellow-300"
          symbolColor="border-yellow-400"
          symbol={solarSymbol}
        >
          <GrowthSection />
        </Section>

        <Section
          id="heart"
          title="Human-Centred Technology"
          subtitle="Designing intelligent systems that prioritise accessibility, emotional clarity, neurodiversity, and meaningful human interaction."
          accent="bg-emerald-400"
          symbolColor="border-emerald-400"
          symbol={heartSymbol}
        >
          <SpectrumCard />
        </Section>

        <Section
          id="expression"
          title="Expression"
          subtitle="Exploring storytelling, communication, media, and cultural analysis through emotionally engaging digital experiences."
          accent="bg-cyan-400"
          symbolColor="border-cyan-400"
          symbol={throatSymbol}
        >
          <ExpressionSection />
        </Section>

        <Section
          id="vision"
          title="Vision"
          subtitle="Exploring the future of human-centred AI, immersive systems, and emotionally intelligent technology."
          accent="bg-indigo-400"
          symbolColor="border-indigo-400"
          symbol={thirdEyeSymbol}
        >
          <VisionSection />
        </Section>

        <Section
          id="crown"
          title="Philosophy"
          subtitle="Mindfulness, systems thinking, and creating technology with intention and depth."
          accent="bg-violet-400"
          symbolColor="border-violet-400"
          symbol={crownSymbol}
        >
          <PhilosophyPanel />
          <div className="mt-16">
            <ContactPanel />
          </div>
        </Section>

      </main>
    </>
  );
}

export default App;