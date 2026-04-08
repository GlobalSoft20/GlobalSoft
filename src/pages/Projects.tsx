import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

const categories = ["All", "Web", "Mobile", "Enterprise", "Cloud"];

const projects = [
  { title: "FinTrack Pro", category: "Web", desc: "A comprehensive financial management platform for SMEs with real-time analytics.", tech: ["React", "Node.js", "PostgreSQL"], color: "from-blue-500/20 to-cyan-500/20" },
  { title: "HealthLink Mobile", category: "Mobile", desc: "Patient engagement app connecting doctors and patients with telemedicine features.", tech: ["React Native", "Firebase", "WebRTC"], color: "from-green-500/20 to-emerald-500/20" },
  { title: "LogiChain ERP", category: "Enterprise", desc: "End-to-end supply chain management system for a logistics company.", tech: ["Angular", ".NET", "SQL Server"], color: "from-purple-500/20 to-violet-500/20" },
  { title: "CloudMigrate", category: "Cloud", desc: "AWS migration project for a banking institution with zero downtime.", tech: ["AWS", "Terraform", "Docker"], color: "from-orange-500/20 to-amber-500/20" },
  { title: "EduPortal", category: "Web", desc: "Learning management system with video streaming and interactive quizzes.", tech: ["Next.js", "Supabase", "Stripe"], color: "from-pink-500/20 to-rose-500/20" },
  { title: "AgriSmart", category: "Mobile", desc: "IoT-powered agricultural monitoring app for smart farming.", tech: ["Flutter", "Python", "MQTT"], color: "from-teal-500/20 to-green-500/20" },
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

const Projects = () => {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <div className="pt-16 sm:pt-20">
      <section className="section-padding bg-secondary/20">
        <div className="container-custom">
          <SectionHeading
            label="Portfolio"
            title="Projects We've Delivered"
            description="A showcase of our best work across industries and technologies."
          />
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                  active === cat ? "gold-gradient text-primary-foreground" : "bg-secondary text-muted-foreground hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p, i) => (
              <motion.div
                key={p.title}
                {...fadeUp}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                layout
                className="glass-card overflow-hidden group"
              >
                <div className={`h-40 bg-gradient-to-br ${p.color} flex items-center justify-center`}>
                  <ExternalLink className="w-10 h-10 text-foreground/30 group-hover:text-foreground/60 transition-colors" />
                </div>
                <div className="p-6">
                  <div className="text-xs text-primary font-semibold uppercase tracking-wider mb-1">{p.category}</div>
                  <h3 className="font-display text-lg font-semibold text-foreground mb-2">{p.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">{p.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {p.tech.map((t) => (
                      <span key={t} className="px-2.5 py-1 rounded-full bg-secondary text-xs text-muted-foreground">{t}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Projects;
