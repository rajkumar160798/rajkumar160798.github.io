
import React from "react";

const About = () => {
  const skills = [
    "Python", "GCP", "BigQuery", "Airflow", "Spark", "SQL",
    "Angular", "React", "Spring Boot", "AWS", "Firebase",
    "FastAPI", "Docker", "GitHub CI/CD", "Firestore", 
    "Alibi", "AutoML", "TypeScript", "Microservices"
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="mb-16 relative">
          <h2 className="text-3xl md:text-4xl font-bold">
            <span className="text-gradient">About Me</span>
          </h2>
          <div className="h-1 w-12 bg-neon-purple mt-4"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <p className="text-lg text-foreground/80 mb-6 leading-relaxed italic border-l-4 border-neon-purple pl-4">
              "Building innovative solutions, one line of code at a time. That’s not just my banner, it's how I operate every day."
            </p>

            <p className="text-lg text-foreground/80 mb-4 leading-relaxed">
              I'm a passionate Engineer with hands-on experience in:
            </p>
            <ul className="list-disc list-inside text-foreground/80 mb-6 space-y-1 marker:text-neon-purple">
              <li><span className="font-semibold text-foreground text-gradient">AI & MLOps</span> (Forecasting, Drift Detection, Anomaly Detection)</li>
              <li><span className="font-semibold text-foreground">Full-Stack Development</span> (Angular, React, Spring Boot)</li>
              <li><span className="font-semibold text-foreground">Cloud Platforms</span> (GCP, AWS, Firebase)</li>
              <li><span className="font-semibold text-foreground">DevOps</span> (Apache Airflow, FastAPI, Docker, GitHub CI/CD)</li>
              <li><span className="font-semibold text-foreground">Data Engineering</span> (BigQuery, Firestore, Python, SQL)</li>
            </ul>

            <p className="text-lg text-foreground/80 mb-6 leading-relaxed">
              Currently publishing technical blogs & research articles focused on Predictive Maintenance, AI Forecast Monitoring, Healthcare Risk Prediction, Drift Detection with Alibi & Airflow, and ML Pipeline Automation. Published on <a href="https://medium.com/@myakalarajkumar1998" target="_blank" rel="noopener noreferrer" className="text-neon-purple hover:underline">Medium</a>, and actively contributing to GitHub Projects and actively publishing research articles <a href="https://scholar.google.com/citations?user=Kqka0U0AAAAJ" target="_blank" rel="noopener noreferrer" className="text-neon-purple hover:underline">Google Scholar</a>.
            </p>

            <p className="text-lg text-foreground/80 mb-6 leading-relaxed">
              Creator of <strong>ProvansIQ</strong>, an end-to-end Predictive Maintenance Platform with Smart Alerts, AutoML, and Root Cause Engine.
            </p>

            <div className="mb-8">
              <h3 className="text-xl font-bold mb-3 text-gradient">My Mission</h3>
              <p className="text-lg text-foreground/80 leading-relaxed">
                To elevate my technical portfolio toward AI/ML through impactful contributions, thought leadership, and original innovations in AI-powered automation.
              </p>
            </div>

            <p className="text-lg text-foreground/80 mb-8 leading-relaxed">
              My passion lies in applying machine learning to solve real-world problems in predictive maintenance, anomaly detection, and operational optimization, helping businesses reduce downtime, increase efficiency, and make intelligent data-driven decisions.
            </p>

            <div className="glass-card p-5 rounded-xl border border-white/10 mb-8">
              <p className="mb-2"><strong className="text-neon-purple">Niche:</strong> AI for Predictive Maintenance & Smart Automation</p>
              <p className="mb-2"><strong className="text-neon-purple">Tools:</strong> Python, GCP, BigQuery, Airflow, Spark, SQL</p>
              <p><strong className="text-neon-purple">Current Focus:</strong> Developing public projects, publishing insights, and contributing to the data/ML community</p>
            </div>

            <p className="text-lg text-foreground/80">
              Feel free to connect, collaborate, or explore my work via  <a href="https://scholar.google.com/citations?user=Kqka0U0AAAAJ" target="_blank" rel="noopener noreferrer" className="text-neon-purple hover:underline">Google Scholar</a>.
            </p>
          </div>

          <div className="flex flex-col">
            <h3 className="text-xl font-bold mb-6 text-gradient">Skills & Technologies</h3>
            <div className="flex flex-wrap gap-3 mb-10">
              {skills.map((skill, index) => (
                <span 
                  key={index}
                  className="px-4 py-2 rounded-full neon-border text-foreground/80 bg-background hover:bg-neon-purple/10 transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
            
            <div className="mt-2">
              <h3 className="text-xl font-bold mb-6 text-gradient">Experience</h3>
              <div className="space-y-6">
                <div className="glass-card p-6">
                  <h4 className="font-bold">Software Engineer</h4>
                  <p className="text-neon-purple">CVS HEALTH | GCP | AI | Angular + Spring Boot • 2023–Present</p>
                  <p className="text-foreground/70 mt-2">
                    Leading development of cloud-native, ML-integrated applications with real-time monitoring and interactive dashboards
                  </p>
                </div>
                <div className="glass-card p-6">
                  <h4 className="font-bold">Software Engineer</h4>
                  <p className="text-neon-purple">Barclays | React + Spring Boot • 2022–2023</p>
                  <p className="text-foreground/70 mt-2">
                    Built and deployed microservices, implemented secure authentication flows, and optimized application performance
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
