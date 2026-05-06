"use client";

import { motion } from "framer-motion";
import { CheckCircle2, HeartHandshake, BookOpen, Globe2, Palette, Users, BrainCircuit } from "lucide-react";

export default function Services() {
  const pillars = [
    {
      id: "01",
      title: "Solidarité",
      desc: "Nous aidons les familles en difficulté grâce à des actions solidaires concrètes et régulières.",
      icon: HeartHandshake,
      color: "text-rose-500",
      bg: "bg-rose-500/10",
      items: [
        "Aide alimentaire d'urgence",
        "Distribution de vêtements",
        "Soutien aux familles",
        "Écoute et accompagnement",
      ],
    },
    {
      id: "02",
      title: "Éducation",
      desc: "Nous croyons que l'éducation change des vies. Elle ouvre des portes et crée des opportunités durables.",
      icon: BookOpen,
      color: "text-blue-500",
      bg: "bg-blue-500/10",
      items: [
        "Soutien scolaire personnalisé",
        "Aide aux devoirs",
        "Ateliers éducatifs créatifs",
        "Réussite et épanouissement",
      ],
    },
    {
      id: "03",
      title: "Intégration",
      desc: "Nous accompagnons les nouveaux arrivants dans leur parcours d'intégration et leur insertion sociale.",
      icon: Globe2,
      color: "text-emerald-500",
      bg: "bg-emerald-500/10",
      items: [
        "Cours de langue (FR / NL)",
        "Orientation et information",
        "Aide administrative",
        "Accompagnement social",
      ],
    },
  ];

  return (
    <div className="flex flex-col min-h-screen pt-10">
      {/* Hero */}
      <section className="bg-muted py-20 border-b">
        <div className="container mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6"
          >
            Nos Actions
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-muted-foreground max-w-2xl mx-auto"
          >
            Découvrez nos trois piliers d'action et nos activités pour les enfants et la communauté.
          </motion.p>
        </div>
      </section>

      {/* Pillars */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="space-y-12">
            {pillars.map((pillar, index) => (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="grid md:grid-cols-5 gap-8 items-center bg-card border rounded-3xl p-8 md:p-12"
              >
                <div className="md:col-span-2 space-y-6">
                  <div className={`inline-flex p-4 rounded-2xl ${pillar.bg} ${pillar.color}`}>
                    <pillar.icon className="h-10 w-10" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-muted-foreground mb-2">Pilier {pillar.id}</div>
                    <h2 className="text-3xl font-bold mb-4">{pillar.title}</h2>
                    <p className="text-muted-foreground text-lg leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
                <div className="md:col-span-3 grid sm:grid-cols-2 gap-4">
                  {pillar.items.map((item) => (
                    <div key={item} className="flex items-center gap-3 bg-muted/50 p-4 rounded-xl">
                      <CheckCircle2 className={`h-5 w-5 shrink-0 ${pillar.color}`} />
                      <span className="font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Activities */}
      <section className="py-24 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight mb-4">
              Activités et Cohésion
            </h2>
            <p className="text-lg text-muted-foreground">
              Des espaces d'apprentissage et de partage pour transformer des vies et bâtir des ponts.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-card p-8 rounded-2xl border flex flex-col items-center text-center shadow-sm"
            >
              <div className="p-4 bg-orange-100 dark:bg-orange-950/30 text-orange-600 rounded-full mb-6">
                <Palette className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold mb-3">Activités Enfants</h3>
              <p className="text-muted-foreground mb-6">
                Des moments de joie et de créativité pour nos jeunes, chaque semaine. Ateliers, sport et sorties.
              </p>
              <div className="mt-auto px-4 py-1.5 bg-muted rounded-full text-sm font-medium">
                Enfants 6-16 ans
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-card p-8 rounded-2xl border flex flex-col items-center text-center shadow-sm"
            >
              <div className="p-4 bg-blue-100 dark:bg-blue-950/30 text-blue-600 rounded-full mb-6">
                <Users className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold mb-3">Cohésion Sociale</h3>
              <p className="text-muted-foreground mb-6">
                Événements festifs et solidaires pour renforcer les liens entre les habitants du quartier.
              </p>
              <div className="mt-auto px-4 py-1.5 bg-muted rounded-full text-sm font-medium">
                Pour tous
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-card p-8 rounded-2xl border flex flex-col items-center text-center shadow-sm"
            >
              <div className="p-4 bg-green-100 dark:bg-green-950/30 text-green-600 rounded-full mb-6">
                <BrainCircuit className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold mb-3">Éveil Citoyen</h3>
              <p className="text-muted-foreground mb-6">
                Sensibilisation, engagement communautaire et débats pour grandir ensemble.
              </p>
              <div className="mt-auto px-4 py-1.5 bg-muted rounded-full text-sm font-medium">
                Adolescents & Adultes
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
