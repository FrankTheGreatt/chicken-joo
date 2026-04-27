import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { branches } from "@/data/branches";
import { AlertCircle, Clock, ExternalLink, MapPin, Phone } from "lucide-react";
import { motion } from "motion/react";

export function BranchesPage() {
  return (
    <Layout>
      {/* Hero */}
      <section className="bg-card border-b border-border py-12 md:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-primary font-bold uppercase tracking-widest text-xs mb-2">
              Visit Us
            </p>
            <h1 className="font-display text-5xl md:text-6xl font-extrabold text-foreground mb-3">
              Our Branches
            </h1>
            <p className="text-muted-foreground text-lg max-w-lg mx-auto">
              Find your nearest Chicken Joo location and experience the bold
              taste of Korean fried chicken.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Sample Data Notice */}
      <div className="bg-secondary/10 border-b border-secondary/30 py-3">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2 justify-center text-sm">
          <AlertCircle className="h-4 w-4 text-secondary shrink-0" />
          <span className="text-secondary font-medium">
            Branch information below is sample data — to be updated with actual
            locations.
          </span>
        </div>
      </div>

      {/* Branches Grid */}
      <section className="bg-background py-12 md:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
            data-ocid="branches.list"
          >
            {branches.map((branch, i) => (
              <motion.article
                key={branch.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card rounded-2xl overflow-hidden shadow-card border border-border hover:shadow-elevated transition-smooth"
                data-ocid={`branches.item.${i + 1}`}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={branch.image}
                    alt={branch.name}
                    className="w-full h-52 object-cover"
                  />
                  <div className="absolute top-3 left-3 flex gap-2 flex-wrap">
                    <span className="bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full">
                      {branch.city}
                    </span>
                    <span className="bg-secondary/90 text-secondary-foreground text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                      <AlertCircle className="h-3 w-3" />
                      Sample Data
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h2 className="font-display font-extrabold text-xl text-foreground mb-4">
                    {branch.name}
                  </h2>

                  <div className="flex flex-col gap-3">
                    <div className="flex items-start gap-3 text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                      <span>{branch.address}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <Phone className="h-4 w-4 text-secondary shrink-0" />
                      <a
                        href={`tel:${branch.phone}`}
                        className="hover:text-primary transition-smooth"
                        data-ocid={`branches.phone.${i + 1}`}
                      >
                        {branch.phone}
                      </a>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <Clock className="h-4 w-4 text-primary shrink-0" />
                      <span>{branch.hours}</span>
                    </div>
                  </div>

                  <div className="mt-5">
                    <Button
                      asChild
                      variant="outline"
                      className="w-full rounded-xl font-bold border-primary/30 text-primary hover:bg-primary/5 transition-smooth"
                      data-ocid={`branches.map.${i + 1}.button`}
                    >
                      <a
                        href={branch.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <MapPin className="mr-2 h-4 w-4" />
                        View on Map
                        <ExternalLink className="ml-2 h-3.5 w-3.5" />
                      </a>
                    </Button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Coming Soon Banner */}
      <section className="bg-muted/40 py-12 md:py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-card rounded-3xl p-10 shadow-card border border-border"
          >
            <div className="text-5xl mb-4">📍</div>
            <h2 className="font-display text-3xl font-extrabold text-foreground mb-2">
              More Branches Coming Soon!
            </h2>
            <p className="text-muted-foreground text-base max-w-sm mx-auto">
              We're expanding! Follow us for updates on new Chicken Joo
              locations near you.
            </p>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
