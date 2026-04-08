import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Globe, Smartphone, Server, Cloud, ArrowRight, Star, Quote } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import AnimatedCounter from "@/components/AnimatedCounter";

const services = [
  { icon: Globe, title: "Web Development", desc: "Scalable web applications built with modern frameworks and best practices." },
  { icon: Smartphone, title: "Mobile Apps", desc: "Native and cross-platform mobile solutions for iOS and Android." },
  { icon: Server, title: "System Development", desc: "Enterprise-grade systems tailored to your business processes." },
  { icon: Cloud, title: "Cloud Solutions", desc: "Cloud infrastructure, migration, and DevOps automation." },
];

const testimonials = [
  { name: "Sarah M.", role: "CTO, TechVentures", text: "GlobalSoft transformed our entire digital infrastructure. Their team delivered beyond expectations.", rating: 5 },
  { name: "David K.", role: "CEO, FinancePro", text: "Professional, reliable, and innovative. They built our platform in record time with exceptional quality.", rating: 5 },
  { name: "Amira L.", role: "Director, HealthLink", text: "The mobile app they developed for us has been a game-changer for our patient engagement.", rating: 5 },
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

const Index = () => (
  <div className="pt-16 sm:pt-20">
    {/* Hero */}
    <section className="section-padding min-h-[85vh] flex items-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase gold-gradient text-primary-foreground mb-6">
            Enterprise Software Solutions
          </span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-7xl font-bold text-foreground leading-tight mb-6">
            We Build <span className="gold-text">Powerful</span> Software Solutions
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-xl mb-8 leading-relaxed">
            GlobalSoft Ltd delivers high-quality, scalable digital products — from web and mobile apps to enterprise systems and cloud infrastructure.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/contact"
              className="px-8 py-3.5 rounded-lg font-semibold gold-gradient text-primary-foreground transition-opacity hover:opacity-90 flex items-center gap-2"
            >
              Get Started <ArrowRight size={18} />
            </Link>
            <Link
              to="/about"
              className="px-8 py-3.5 rounded-lg font-semibold border border-border text-foreground hover:bg-secondary transition-colors"
            >
              Learn More
            </Link>
          </div>
        </motion.div>
      </div>
    </section>

    {/* Counters */}
    <section className="section-padding bg-secondary/20">
      <div className="container-custom grid grid-cols-2 md:grid-cols-4 gap-8">
        <AnimatedCounter end={150} suffix="+" label="Projects Delivered" />
        <AnimatedCounter end={80} suffix="+" label="Happy Clients" />
        <AnimatedCounter end={50} suffix="+" label="Team Members" />
        <AnimatedCounter end={6} suffix="+" label="Years Experience" />
      </div>
    </section>

    {/* Services Preview */}
    <section className="section-padding">
      <div className="container-custom">
        <SectionHeading
          label="What We Do"
          title="Our Core Services"
          description="We deliver end-to-end technology solutions that drive growth and innovation."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              {...fadeUp}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card p-6 group hover:border-primary/30 transition-colors"
            >
              <div className="w-12 h-12 rounded-lg gold-gradient flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <service.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="font-display text-lg font-semibold text-foreground mb-2">{service.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-primary font-medium hover:underline"
          >
            View All Services <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>

    {/* Testimonials */}
    <section className="section-padding bg-secondary/20">
      <div className="container-custom">
        <SectionHeading label="Testimonials" title="What Our Clients Say" />
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              {...fadeUp}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="glass-card p-6"
            >
              <Quote className="w-8 h-8 text-primary/40 mb-4" />
              <p className="text-foreground/80 text-sm leading-relaxed mb-4">"{t.text}"</p>
              <div className="flex items-center gap-1 mb-3">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="font-semibold text-foreground text-sm">{t.name}</p>
              <p className="text-xs text-muted-foreground">{t.role}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="section-padding">
      <div className="container-custom">
        <motion.div
          {...fadeUp}
          className="glass-card p-10 sm:p-16 text-center relative overflow-hidden"
        >
          <div className="absolute inset-0 gold-gradient opacity-5" />
          <div className="relative z-10">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Ready to Build Something Great?
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto mb-8">
              Let's discuss your project and turn your vision into a powerful digital product.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg font-semibold gold-gradient text-primary-foreground hover:opacity-90 transition-opacity"
            >
              Contact Us <ArrowRight size={18} />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  </div>
);

export default Index;
