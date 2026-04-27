import { Layout } from "@/components/Layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { branches } from "@/data/branches";
import { menuItems } from "@/data/menu";
import { Link } from "@tanstack/react-router";
import { ArrowRight, MapPin, Star } from "lucide-react";
import { motion } from "motion/react";

const featured = menuItems.filter((m) => m.badge === "Bestseller").slice(0, 3);
const featuredBranches = branches.slice(0, 2);

export function HomePage() {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative overflow-hidden bg-card min-h-[80vh] flex items-center">
        {/* Decorative background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-20 -right-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-secondary/8 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 w-full">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            {/* Text */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="flex flex-col gap-5"
            >
              <Badge className="w-fit bg-primary/10 text-primary border-primary/20 text-xs font-bold uppercase tracking-widest px-3 py-1">
                Authentic Korean Flavor
              </Badge>
              <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-extrabold leading-none tracking-tight text-foreground">
                Bold Flavor,
                <br />
                <span className="text-secondary">Korean</span> Spice.
                <br />
                <span className="text-primary">Chicken Joo!</span>
              </h1>
              <p className="text-muted-foreground text-lg max-w-sm">
                Crispy boneless fried chicken with authentic Korean sauces —
                freshly made every time you crave it.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button
                  asChild
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold rounded-xl px-7 shadow-card transition-smooth"
                  data-ocid="hero.explore_menu.primary_button"
                >
                  <Link to="/menu">
                    Explore the Menu <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="rounded-xl px-7 border-border hover:bg-muted font-bold transition-smooth"
                  data-ocid="hero.find_branch.secondary_button"
                >
                  <Link to="/branches">
                    <MapPin className="mr-2 h-4 w-4" /> Find a Branch
                  </Link>
                </Button>
              </div>
            </motion.div>

            {/* Hero Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="relative"
            >
              <div className="rounded-2xl overflow-hidden shadow-elevated">
                <img
                  src="/assets/generated/hero-chicken.dim_1200x600.jpg"
                  alt="Signature Korean Fried Chicken"
                  className="w-full h-72 md:h-[420px] object-cover"
                />
              </div>
              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="absolute -bottom-4 -left-4 bg-card shadow-elevated rounded-2xl px-4 py-3 flex items-center gap-2 border border-border"
              >
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <span className="font-bold text-sm text-foreground">
                  Customer Favorite
                </span>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Bestsellers */}
      <section className="bg-background py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="text-primary font-bold uppercase tracking-widest text-xs mb-2">
              Menu Highlights
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-extrabold text-foreground">
              Our Chicken Favorites
            </h2>
            <p className="text-muted-foreground mt-3 max-w-md mx-auto">
              Crispy, saucy, and irresistibly good. These are the dishes our
              customers keep coming back for.
            </p>
          </motion.div>

          <div
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
            data-ocid="bestsellers.list"
          >
            {featured.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card rounded-2xl overflow-hidden shadow-card border border-border hover:shadow-elevated transition-smooth group"
                data-ocid={`bestsellers.item.${i + 1}`}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-smooth"
                  />
                  {item.badge && (
                    <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground border-0 text-xs font-bold">
                      {item.badge}
                    </Badge>
                  )}
                </div>
                <div className="p-5">
                  <h3 className="font-display font-bold text-lg text-foreground mb-1">
                    {item.name}
                  </h3>
                  <p className="text-muted-foreground text-sm line-clamp-2 mb-3">
                    {item.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="font-extrabold text-primary text-xl">
                      ₱{item.price}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-xl px-8 font-bold border-primary/30 text-primary hover:bg-primary/5 transition-smooth"
              data-ocid="bestsellers.view_full_menu.button"
            >
              <Link to="/menu">
                View Full Menu <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why Chicken Joo */}
      <section className="bg-muted/40 py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="text-secondary font-bold uppercase tracking-widest text-xs mb-2">
              Why Choose Us
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-extrabold text-foreground">
              The Chicken Joo Difference
            </h2>
          </motion.div>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              {
                emoji: "🔥",
                title: "Bold Korean Flavors",
                desc: "Authentic yangnyeom, soy garlic, and honey butter sauces made from real Korean recipes.",
              },
              {
                emoji: "✂️",
                title: "100% Boneless",
                desc: "No bones, no fuss. Every bite is pure crispy, juicy chicken — easier to enjoy, impossible to stop.",
              },
              {
                emoji: "🍚",
                title: "Fresh Every Order",
                desc: "Cooked to order using fresh chicken and house-made sauces. No reheated batches, ever.",
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="bg-card rounded-2xl p-6 shadow-card border border-border text-center"
              >
                <div className="text-4xl mb-4">{item.emoji}</div>
                <h3 className="font-display font-bold text-lg text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Branches Teaser */}
      <section className="bg-background py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="text-primary font-bold uppercase tracking-widest text-xs mb-2">
              Find Us
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-extrabold text-foreground">
              Our Locations
            </h2>
            <p className="text-muted-foreground mt-3 max-w-md mx-auto">
              Visit your nearest Chicken Joo branch and taste the difference.
            </p>
          </motion.div>
          <div
            className="grid sm:grid-cols-2 gap-6"
            data-ocid="branches_teaser.list"
          >
            {featuredBranches.map((branch, i) => (
              <motion.div
                key={branch.id}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card rounded-2xl overflow-hidden shadow-card border border-border"
                data-ocid={`branches_teaser.item.${i + 1}`}
              >
                <img
                  src={branch.image}
                  alt={branch.name}
                  className="w-full h-40 object-cover"
                />
                <div className="p-5">
                  <h3 className="font-display font-bold text-base text-foreground mb-1">
                    {branch.name}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-1 flex items-start gap-1.5">
                    <MapPin className="h-3.5 w-3.5 mt-0.5 shrink-0 text-primary" />
                    {branch.address}
                  </p>
                  <p className="text-muted-foreground text-xs">
                    {branch.hours}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-xl px-8 font-bold border-primary/30 text-primary hover:bg-primary/5 transition-smooth"
              data-ocid="branches_teaser.view_all.button"
            >
              <Link to="/branches">
                See All Branches <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
