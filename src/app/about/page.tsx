"use client";

import { motion } from "framer-motion";
import { CheckCircle2, ShieldCheck, Heart, Scale, Globe } from "lucide-react";

export default function About() {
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
            Qui sommes-nous ?
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-muted-foreground max-w-2xl mx-auto"
          >
            Une association humaine au service de tous, née d'une conviction
            profonde : chaque être humain mérite dignité, soutien et opportunité.
          </motion.p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold tracking-tight mb-6">Notre Mission</h2>
              <div className="space-y-4 text-lg text-muted-foreground">
                <p>
                  Fondée à Liège, notre association mobilise bénévoles, partenaires et
                  donateurs pour apporter des réponses concrètes aux besoins des
                  familles, enfants et personnes isolées.
                </p>
                <p>
                  Notre approche est simple : aller vers les gens, comprendre
                  leurs besoins, et agir avec bienveillance. Pas de jugement, pas
                  de condition — juste de l'humanité.
                </p>
              </div>
              <ul className="mt-8 space-y-3">
                {[
                  "Association reconnue",
                  "Transparence totale",
                  "Action de terrain",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <CheckCircle2 className="h-6 w-6 text-primary" />
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-muted rounded-3xl p-12 text-center relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <ShieldCheck className="w-48 h-48" />
              </div>
              <div className="relative z-10">
                <div className="text-6xl text-primary font-serif mb-6">"</div>
                <p className="text-2xl font-medium leading-relaxed italic mb-8">
                  Chaque personne mérite d'être soutenue, écoutée et accompagnée
                  vers un avenir meilleur.
                </p>
                <div className="font-bold">— L'équipe TUSSNA</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-primary text-primary-foreground py-24" id="values">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight mb-4">Nos Valeurs</h2>
            <p className="text-lg opacity-90">
              Les principes fondamentaux qui orientent chacune de nos actions.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Solidarité", icon: Heart, text: "Nous croyons en la force du collectif. Ensemble, nous sommes plus forts." },
              { title: "Respect", icon: ShieldCheck, text: "Chaque personne mérite d'être traitée avec dignité et bienveillance." },
              { title: "Égalité", icon: Scale, text: "Nous luttons pour un accès équitable aux droits et aux opportunités." },
              { title: "Humanité", icon: Globe, text: "L'humain est au cœur de tout ce que nous faisons, sans exception." },
            ].map((value, i) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-primary-foreground/10 rounded-2xl p-8 text-center backdrop-blur-sm"
              >
                <div className="mx-auto bg-primary-foreground/20 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                  <value.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                <p className="opacity-90">{value.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
