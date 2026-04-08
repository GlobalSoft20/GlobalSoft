import { motion } from "framer-motion";
import { Linkedin, Github, Mail } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

const team = [
  { name: "Mfitumukiza Amani", role: "CEO", bio: "Visionary leader with 10+ years in tech entrepreneurship and enterprise strategy." },
  { name: "Nuwokwizerwa Jean Romeo", role: "Chief Technology Officer", bio: "Full-stack architect passionate about scalable systems and emerging technologies." },
  { name: "Iranzi Charles", role: "Chief Marketing Officer", bio: "Brand strategist driving GlobalSoft's market presence across East Africa and beyond." },
  { name: "Iratuzi Hypolite", role: "Chief Operating Officer", bio: "Operations expert ensuring seamless delivery and client satisfaction." },
  { name: "Ishimwe Grace", role: "Lead Developer", bio: "Senior engineer specializing in React, Node.js, and cloud-native applications." },
  { name: "Mugisha Patrick", role: "UI/UX Designer", bio: "Design thinker creating intuitive and beautiful digital experiences." },
  { name: "Uwase Diana", role: "Project Manager", bio: "Agile practitioner ensuring on-time, on-budget project delivery." },
  { name: "Habimana Eric", role: "DevOps Engineer", bio: "Infrastructure specialist managing CI/CD pipelines and cloud deployments." },
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

const Team = () => (
  <div className="pt-16 sm:pt-20">
    <section className="section-padding bg-secondary/20">
      <div className="container-custom">
        <SectionHeading
          label="Our Team"
          title="Meet the Experts"
          description="A talented team of developers, designers, and strategists committed to delivering excellence."
        />
      </div>
    </section>

    <section className="section-padding">
      <div className="container-custom grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {team.map((member, i) => (
          <motion.div
            key={member.name}
            {...fadeUp}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="glass-card p-6 text-center group hover:border-primary/30 transition-colors"
          >
            <div className="w-20 h-20 rounded-full gold-gradient mx-auto mb-4 flex items-center justify-center text-2xl font-display font-bold text-primary-foreground">
              {member.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
            </div>
            <h3 className="font-display font-semibold text-foreground text-sm">{member.name}</h3>
            <p className="text-xs text-primary font-medium mt-1 mb-3">{member.role}</p>
            <p className="text-xs text-muted-foreground leading-relaxed mb-4">{member.bio}</p>
            <div className="flex justify-center gap-3">
              <Linkedin className="w-4 h-4 text-muted-foreground hover:text-primary transition-colors cursor-pointer" />
              <Github className="w-4 h-4 text-muted-foreground hover:text-primary transition-colors cursor-pointer" />
              <Mail className="w-4 h-4 text-muted-foreground hover:text-primary transition-colors cursor-pointer" />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  </div>
);

export default Team;
