import { Link } from "react-router-dom";
import { Handshake, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => (
  <footer className="bg-secondary/30 border-t border-border/50">
    <div className="container-custom section-padding">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Handshake className="w-7 h-7 text-primary" />
            <span className="font-display text-lg font-bold text-foreground">
              Global<span className="gold-text">Soft</span>
            </span>
          </div>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Your trusted partner in enterprise software. Building powerful, scalable digital solutions since 2018.
          </p>
        </div>

        <div>
          <h4 className="font-display text-sm font-semibold text-foreground mb-4">Quick Links</h4>
          <div className="space-y-2">
            {["About", "Services", "Projects", "Team", "Contact"].map((link) => (
              <Link
                key={link}
                to={`/${link.toLowerCase()}`}
                className="block text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                {link}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-display text-sm font-semibold text-foreground mb-4">Services</h4>
          <div className="space-y-2 text-sm text-muted-foreground">
            <p>Web Development</p>
            <p>Mobile Apps</p>
            <p>Cloud Solutions</p>
            <p>UI/UX Design</p>
            <p>System Development</p>
          </div>
        </div>

        <div>
          <h4 className="font-display text-sm font-semibold text-foreground mb-4">Contact</h4>
          <div className="space-y-3 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-primary" />
              <span>+250 796 037 323</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-primary" />
              <span>GlobalSoftLtd@gmail.com</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary" />
              <span>Kigali, Rwanda</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12 pt-8 border-t border-border/30 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} GlobalSoft Ltd. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
