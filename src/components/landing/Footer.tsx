import { Link } from "react-router-dom";
import logo from "@/assets/guardian-logo.png.asset.json";
import StoreBadges from "@/components/StoreBadges";

const Footer = () => {
  return (
    <footer className="border-t border-border/50 pt-8 pb-6 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <img src={logo.url} alt="Detach Guardian" className="w-9 h-9 shrink-0 rounded-lg object-contain" />
              <span className="text-lg font-bold leading-none whitespace-nowrap">Detach Guardian</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              Detach Guardian: parental controls for iPhone that use a physical card, so screen-time rules actually hold.
            </p>
            <StoreBadges compact />
          </div>

          {/* Product links */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4">Product</h4>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li><Link to="/" className="hover:text-foreground transition-colors">Home</Link></li>
              <li><a href="/#features" className="hover:text-foreground transition-colors">Features</a></li>
              <li><a href="/#how-it-works" className="hover:text-foreground transition-colors">How It Works</a></li>
              <li><a href="/shop" className="hover:text-foreground transition-colors">Shop</a></li>
            </ul>
          </div>

          {/* Company links */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4">Company</h4>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li><Link to="/detach-faq" className="hover:text-foreground transition-colors">FAQ</Link></li>
              <li><Link to="/contact" className="hover:text-foreground transition-colors">Contact</Link></li>
              <li><Link to="/detach-guardian-privacy-policy" className="hover:text-foreground transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-foreground transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-border/50 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground/60">
          <a href="https://getdetach.app" className="hover:text-foreground transition-colors">Looking for Detach for yourself? → getdetach.app</a>
          <span>© {new Date().getFullYear()} Detach Guardian. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
