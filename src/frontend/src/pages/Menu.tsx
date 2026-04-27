import { Layout } from "@/components/Layout";
import { Badge } from "@/components/ui/badge";
import { chickenFlavors, menuCategories, menuItems } from "@/data/menu";
import type { MenuItem } from "@/types";
import { motion } from "motion/react";
import { useState } from "react";

function MenuCard({ item, index }: { item: MenuItem; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: (index % 6) * 0.07 }}
      className="bg-card rounded-2xl overflow-hidden shadow-card border border-border hover:shadow-elevated transition-smooth group"
      data-ocid={`menu.item.${index + 1}`}
    >
      {item.image && (
        <div className="relative overflow-hidden">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-44 object-cover group-hover:scale-105 transition-smooth"
          />
          {item.badge && (
            <Badge
              className={`absolute top-3 left-3 border-0 text-xs font-bold ${
                item.badge === "New"
                  ? "bg-secondary text-secondary-foreground"
                  : "bg-primary text-primary-foreground"
              }`}
            >
              {item.badge}
            </Badge>
          )}
        </div>
      )}
      <div className="p-4">
        {item.badge && !item.image && (
          <Badge className="mb-2 border-0 text-xs font-bold bg-primary text-primary-foreground">
            {item.badge}
          </Badge>
        )}
        <h3 className="font-display font-bold text-base text-foreground mb-1 leading-snug">
          {item.name}
        </h3>
        <p className="text-muted-foreground text-sm line-clamp-2 mb-3">
          {item.description}
        </p>
        <span className="font-extrabold text-primary text-lg">
          ₱{item.price}
        </span>
      </div>
    </motion.div>
  );
}

export function MenuPage() {
  const [activeCategory, setActiveCategory] = useState<string>("chicken");

  const filtered = menuItems.filter((item) => item.category === activeCategory);
  const currentCategoryLabel =
    menuCategories.find((c) => c.id === activeCategory)?.label ?? "";

  return (
    <Layout>
      {/* Hero Banner */}
      <section className="bg-card border-b border-border py-12 md:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-primary font-bold uppercase tracking-widest text-xs mb-2">
              What We Serve
            </p>
            <h1 className="font-display text-5xl md:text-6xl font-extrabold text-foreground mb-3">
              Our Menu
            </h1>
            <p className="text-muted-foreground text-lg max-w-lg mx-auto">
              Bold Korean flavors in every bite — choose your size, pick your
              flavor.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Menu Board Image */}
      <section className="bg-muted/30 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl overflow-hidden shadow-elevated border border-border">
            <img
              src="/assets/menu-board.png"
              alt="Chicken Joo Menu Board"
              className="w-full object-contain"
            />
          </div>
        </div>
      </section>

      {/* Flavors Section */}
      <section className="bg-primary/5 border-y border-border py-10 md:py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-8"
          >
            <p className="text-primary font-bold uppercase tracking-widest text-xs mb-2">
              Available Flavors
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-foreground mb-2">
              8 Bold Flavors to Choose From
            </h2>
            <p className="text-muted-foreground text-base max-w-md mx-auto">
              Every chicken order comes with your choice of flavor — mix and
              match with our larger sizes.
            </p>
          </motion.div>
          <div
            className="grid grid-cols-2 sm:grid-cols-4 gap-4"
            data-ocid="menu.flavors.list"
          >
            {chickenFlavors.map((flavor, i) => (
              <motion.div
                key={flavor.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="bg-card rounded-xl p-4 text-center border border-border shadow-card hover:shadow-elevated hover:-translate-y-0.5 transition-smooth"
                data-ocid={`menu.flavor.item.${i + 1}`}
              >
                <div className="text-3xl mb-2">{flavor.emoji}</div>
                <p className="font-display font-bold text-sm text-foreground leading-snug mb-1">
                  {flavor.name}
                </p>
                <p className="text-muted-foreground text-xs line-clamp-2">
                  {flavor.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Category Tabs */}
      <section className="bg-background py-10 md:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter Tabs */}
          <div
            className="flex gap-2 overflow-x-auto pb-2 mb-10 scrollbar-hide"
            data-ocid="menu.category.tab"
          >
            {menuCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                data-ocid={`menu.filter.${cat.id}`}
                className={`whitespace-nowrap px-5 py-2.5 rounded-xl font-bold text-sm transition-smooth shrink-0 ${
                  activeCategory === cat.id
                    ? "bg-primary text-primary-foreground shadow-card"
                    : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Section heading */}
          <div className="mb-6">
            <h2 className="font-display text-2xl font-extrabold text-foreground">
              {currentCategoryLabel}
            </h2>
          </div>

          {/* Grid */}
          <div
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
            data-ocid="menu.list"
          >
            {filtered.map((item, i) => (
              <MenuCard key={item.id} item={item} index={i} />
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
