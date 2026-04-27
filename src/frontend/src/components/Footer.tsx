import { Link } from "@tanstack/react-router";

export function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-8">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start gap-3">
            <img
              src="/assets/logo.png"
              alt="Chicken Joo"
              className="h-12 w-auto object-contain"
            />
            <p className="text-muted-foreground text-sm font-semibold tracking-widest uppercase">
              Boneless Fried Chicken
            </p>
            <p className="text-muted-foreground text-xs max-w-xs text-center md:text-left">
              Authentic Korean flavors, freshly made. Bold spices, tender
              chicken — every single time.
            </p>
          </div>

          {/* Navigation */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <p className="text-foreground font-bold text-sm mb-1 uppercase tracking-wide">
              Explore
            </p>
            <Link
              to="/"
              className="text-muted-foreground hover:text-primary text-sm transition-smooth"
              data-ocid="footer.home.link"
            >
              Home
            </Link>
            <Link
              to="/menu"
              className="text-muted-foreground hover:text-primary text-sm transition-smooth"
              data-ocid="footer.menu.link"
            >
              Menu
            </Link>
            <Link
              to="/branches"
              className="text-muted-foreground hover:text-primary text-sm transition-smooth"
              data-ocid="footer.branches.link"
            >
              Branches
            </Link>
          </div>

          {/* Contact */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <p className="text-foreground font-bold text-sm mb-1 uppercase tracking-wide">
              Contact
            </p>
            <p className="text-muted-foreground text-sm">info@chickenjoo.com</p>
            <p className="text-muted-foreground text-sm">+63 2 8123 4567</p>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>© {year} Chicken Joo. All rights reserved.</p>
          <p>
            Built with love using{" "}
            <a
              href={caffeineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-smooth underline underline-offset-2"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
