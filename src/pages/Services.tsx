import { motion } from "framer-motion";
import { Globe, Smartphone, Server, Cloud, Palette, Database, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import SectionHeading from "@/components/SectionHeading";

const services = [
  { icon: Globe, title: "Web Development", desc: "Full-stack web applications using React, Node.js, and modern cloud-native architectures. We build responsive, fast, and SEO-optimized platforms.", features: ["Single Page Applications", "Progressive Web Apps", "E-commerce Platforms", "Content Management Systems"] },
  { icon: Smartphone, title: "Mobile App Development", desc: "Cross-platform and native mobile apps for iOS and Android using React Native and Flutter.", features: ["iOS & Android Apps", "Cross-platform Development", "App Store Optimization", "Push Notifications"] },
  { icon: Server, title: "System Development", desc: "Enterprise resource planning, inventory management, and custom business systems.", features: ["ERP Solutions", "CRM Systems", "Inventory Management", "Workflow Automation"] },
  { icon: Palette, title: "UI/UX Design", desc: "Human-centered design that drives engagement and delivers exceptional user experiences.", features: ["User Research", "Wireframing & Prototyping", "Visual Design", "Usability Testing"] },
  { icon: Cloud, title: "Cloud Solutions", desc: "Cloud migration, infrastructure setup, and DevOps pipelines on AWS, Azure, and GCP.", features: ["Cloud Migration", "Infrastructure as Code", "CI/CD Pipelines", "Cost Optimization"] },
  { icon: Database, title: "Data & Analytics", desc: "Business intelligence dashboards, data pipelines, and AI-powered analytics solutions.", features: ["Data Warehousing", "BI Dashboards", "Machine Learning", "Real-time Analytics"] },
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

const Services = () => (
  <div className="pt-16 sm:pt-20">
    <section className="section-padding bg-secondary/20">
      <div className="container-custom">
        <SectionHeading
          label="Our Services"
          title="End-to-End Technology Solutions"
          description="From concept to deployment, we deliver comprehensive software services tailored to your business needs."
        />
      </div>
    </section>

    <section className="section-padding">
      <div className="container-custom grid md:grid-cols-2 gap-8">
        {services.map((s, i) => (
          <motion.div
            key={s.title}
            {...fadeUp}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="glass-card p-8 group hover:border-primary/30 transition-colors"
          >
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 rounded-lg gold-gradient flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                <s.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold text-foreground">{s.title}</h3>
                <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{s.desc}</p>
              </div>
            </div>
            <ul className="grid grid-cols-2 gap-2 mt-4">
              {s.features.map((f) => (
                <li key={f} className="flex items-center gap-2 text-xs text-muted-foreground">
                  <ArrowRight className="w-3 h-3 text-primary flex-shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>

    <section className="section-padding bg-secondary/20">
      <div className="container-custom text-center">
        <motion.div {...fadeUp} transition={{ duration: 0.6 }}>
          <h2 className="font-display text-3xl font-bold text-foreground mb-4">Need a Custom Solution?</h2>
          <p className="text-muted-foreground mb-8 max-w-lg mx-auto">We'd love to hear about your project and explore how we can help.</p>
          <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg font-semibold gold-gradient text-primary-foreground hover:opacity-90 transition-opacity">
            Let's Talk <ArrowRight size={18} />
          </Link>
        </motion.div>
      </div>
    </section>
  </div>
);

export default Services;
