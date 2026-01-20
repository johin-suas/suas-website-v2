import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative bg-background overflow-hidden">
      {/* CTA Section */}
      

      {/* Light divider */}
      <div className="border-t border-black" />

      {/* Bottom legal row */}
      <div className="container mx-auto px-4 sm:px-6 py-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Brand */}
          <span className="font-display font-bold text-sm sm:text-base text-background text-black">
            SHUT-UP & SCALE
          </span>

          {/* Legal links */}
          <div className="flex items-center gap-6 text-sm">
            <a
              href="/privacy-policy"
              className="text-black/60 hover:text-black transition-colors "
            >
              Privacy Policy
            </a>
            <a
              href="/terms-and-conditions"
              className="text-black/60 hover:text-black transition-colors"
            >
              Terms & Conditions
            </a>
          </div>

          {/* Copyright */}
          <p className="text-black/40 text-xs sm:text-sm">
            © 2026 SHUT-UP & SCALE
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
