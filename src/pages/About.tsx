import { motion } from "framer-motion";
import { Target, Eye, Heart, Award, Users, Zap } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

const values = [
  { icon: Target, title: "Innovation", desc: "Pushing boundaries with cutting-edge technology." },
  { icon: Heart, title: "Integrity", desc: "Transparent communication and honest partnerships." },
  { icon: Users, title: "Collaboration", desc: "Working together to deliver exceptional results." },
  { icon: Zap, title: "Excellence", desc: "High standards in every line of code we write." },
];

const achievements = [
  "ISO 27001 Certified",
  "AWS Advanced Partner",
  "Google Cloud Partner",
  "Top 10 Tech Company in East Africa 2025",
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

const About = () => (
  <div className="pt-16 sm:pt-20">
    {/* Hero */}
    <section className="section-padding bg-secondary/20">
      <div className="container-custom">
        <SectionHeading
          label="About Us"
          title="Your Trusted Partner in Enterprise Software"
          description="GlobalSoft Ltd has been at the forefront of digital innovation since 2018, delivering world-class software solutions to businesses across the globe."
        />
      </div>
    </section>

    {/* Story */}
    <section className="section-padding">
      <div className="container-custom grid lg:grid-cols-2 gap-12 items-center">
        <motion.div {...fadeUp}>
          <h3 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-4">Our Story</h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Founded in Kigali, Rwanda, GlobalSoft Ltd started with a vision to bridge the technology gap in East Africa and beyond. Today, we serve clients across 15+ countries with a team of 50+ skilled professionals.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            From startups to enterprises, we've helped organizations transform their operations through custom software, mobile applications, cloud infrastructure, and data-driven solutions.
          </p>
        </motion.div>
        <motion.div {...fadeUp} transition={{ delay: 0.2 }} className="glass-card p-8 space-y-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-lg gold-gradient flex items-center justify-center flex-shrink-0">
              <Target className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h4 className="font-display font-semibold text-foreground mb-1">Mission</h4>
              <p className="text-sm text-muted-foreground">To empower businesses with innovative, scalable, and reliable software solutions.</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-lg gold-gradient flex items-center justify-center flex-shrink-0">
              <Eye className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h4 className="font-display font-semibold text-foreground mb-1">Vision</h4>
              <p className="text-sm text-muted-foreground">To be Africa's leading technology partner, driving digital transformation worldwide.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>

    {/* Values */}
    <section className="section-padding bg-secondary/20">
      <div className="container-custom">
        <SectionHeading label="Core Values" title="What Drives Us" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v, i) => (
            <motion.div key={v.title} {...fadeUp} transition={{ delay: i * 0.1 }} className="glass-card p-6 text-center">
              <v.icon className="w-10 h-10 text-primary mx-auto mb-3" />
              <h4 className="font-display font-semibold text-foreground mb-2">{v.title}</h4>
              <p className="text-sm text-muted-foreground">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Achievements */}
    <section className="section-padding">
      <div className="container-custom">
        <SectionHeading label="Achievements" title="Recognized Excellence" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {achievements.map((a, i) => (
            <motion.div key={a} {...fadeUp} transition={{ delay: i * 0.1 }} className="glass-card p-6 text-center">
              <Award className="w-8 h-8 text-primary mx-auto mb-3" />
              <p className="text-sm font-medium text-foreground">{a}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export default About;
