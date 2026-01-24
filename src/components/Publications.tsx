import React from "react";
import { BookOpen } from "lucide-react";

interface PublicationProps {
  title: string;
  conference: string;
  location?: string;
  date?: string;
  description?: string;
  publication?: string;
}

const PublicationItem: React.FC<PublicationProps> = ({
  title,
  conference,
  location,
  date,
  description,
  publication
}) => {
  return (
    <div className="glass-card group p-6 hover:border-neon-purple/30 transition-colors">
      <div className="flex flex-col h-full">
        <h3 className="text-xl font-bold mb-2 group-hover:text-neon-purple transition-colors">
          {title}
        </h3>
        
        <div className="mb-4">
          <span className="inline-block rounded-full px-3 py-1 text-xs font-medium bg-neon-blue/10 text-neon-blue border border-neon-blue/20">
            {conference}
          </span>
        </div>

        {description && (
          <p className="text-foreground/70 mb-4 flex-grow">
            {description}
          </p>
        )}
        {publication && (
          <a 
            href={publication}
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground/60 hover:text-neon-purple transition-colors"
          >
            <BookOpen size={18} />
          </a>
        )}

        <div className="mt-auto pt-4 border-t border-white/5 flex flex-wrap justify-between items-center text-sm text-foreground/50 gap-2">
          {location && (
             <div className="flex items-center gap-1">
               <span>📍 {location}</span>
             </div>
          )}
          {date && (
            <div className="flex items-center gap-1">
              <span>🗓️ {date}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const Publications = () => {
  const publications = [
    {
      title: "AutoDrift: A Forecast-Aware Concept Drift Detection and Retraining Pipeline in MLOps with CMAPSS",
      conference: "IEEE CISOSE (BigData Service)",
      description: "Concept drift poses a critical challenge to deploying reliable machine learning models in real-world production environments, particularly in time series forecasting and predictive maintenance systems. We present AutoDrift, a modular, forecast-aware framework to detect concept drift and trigger the automated retraining of models within modern MLOps pipelines. ",
      publication : "https://ieeexplore.ieee.org/document/11129558",
      location: "Tucson, AZ", 
      date: "July 2025"
    },
    {
      title: "AI-Powered Intrusion Detection with SHAP Explainability and Feedback Loop: A Modular Pipeline for Cyber Threat Classification",
      conference: "IEEE International Carnahan Conference on Security Technology",
      description: "Intrusion Detection Systems (IDS) are fundamental to protecting digital infrastructure against increasingly sophisticated cyber threats. While conventional machine learning approaches for IDS often suffer from limitations including static decision-making pipelines, inherent model opacity, and difficulty in adapting to novel attack vectors, this work introduces a novel, modular, interpretable, and adaptive AI pipeline for robust threat classification.",
      publication : "https://ieeexplore.ieee.org/document/11293951",
      location: "San Antonio, TX", 
      date: "Oct 2025"
    },
    {
      title: "Unified Predictive Maintenance with Generative Anomaly Injection and Reinforcement Learning Scheduling in Data-Driven Digital Twins",
      conference: "IEEE International Conference on Future Machine Learning and Data Science (FMLDS 2025)",
      description: "Presented at IEEE FMLDS 2025, this research introduces a Generative AI-Enhanced Digital Twin (GAI-DT) framework that integrates GAN-based rare fault simulation, SHAP-based explainability, and Reinforcement Learning-based maintenance scheduling. Validated on NASA C-MAPSS, AI4I 2020, and XJTU-SY datasets, the model achieved 12.6 % higher prediction accuracy and 19.4 % downtime reduction. The work demonstrates a scalable, explainable, and self-optimizing predictive-maintenance system for Industry 4.0 environments.",
      publication : "https://drive.google.com/file/d/1TkJm23fAajC1bmYCegvTjgchJUMLLnre/view ",
      location: "Los Angeles, CA", 
      date: "Nov 4, 225" 
    }
  ];

  return (
    <section id="publications" className="py-24 relative overflow-hidden bg-black/20">
      <div className="container mx-auto px-4">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold">
            <span className="text-gradient">Publications</span>
          </h2>
          <div className="h-1 w-12 bg-neon-purple mt-4"></div>
          <p className="text-lg text-foreground/70 mt-6 max-w-2xl">
            Academic contributions and conference proceedings in AI and Security.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {publications.map((pub, index) => (
            <PublicationItem
              key={index}
              {...pub}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Publications;
