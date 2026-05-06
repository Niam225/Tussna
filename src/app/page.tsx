"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Globe2, HeartHandshake, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-background pt-24 pb-32">
        <div className="absolute inset-0 bg-grid-white/10 [mask-image:linear-gradient(to_bottom,white,transparent)]" />
        <div className="container relative mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center rounded-full border bg-muted px-3 py-1 text-sm font-medium mb-8"
          >
            <span className="flex h-2 w-2 rounded-full bg-primary mr-2"></span>
            Association active à Liège, Belgique
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8"
          >
            Ensemble, <br className="hidden md:block" />
            <span className="text-primary">construisons</span> un avenir solidaire
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mx-auto max-w-2xl text-xl text-muted-foreground mb-10"
          >
            TUSSNA ASBL s'engage chaque jour pour la solidarité, l'éducation et
            l'intégration. Nous créons des ponts entre les personnes et offrons
            de nouvelles chances à chacun.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button size="lg" className="h-12 px-8 text-base" asChild>
              <Link href="/contact">
                Rejoignez-nous <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="h-12 px-8 text-base" asChild>
              <Link href="/about">Découvrir notre mission</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-y bg-muted/50">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { label: "Familles aidées", value: "500+" },
              { label: "Bénévoles actifs", value: "120+" },
              { label: "Piliers d'action", value: "3" },
              { label: "Années d'expérience", value: "10+" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="flex flex-col gap-2"
              >
                <div className="text-4xl font-bold text-primary">{stat.value}</div>
                <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
              Nos trois piliers d'action
            </h2>
            <p className="text-lg text-muted-foreground">
              Des actions concrètes, portées par des valeurs humaines fortes pour accompagner ceux qui en ont le plus besoin.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Solidarité",
                description:
                  "Aide alimentaire d'urgence, distribution de vêtements et écoute bienveillante pour les familles en difficulté.",
                icon: HeartHandshake,
                color: "text-rose-500",
                bg: "bg-rose-500/10",
              },
              {
                title: "Éducation",
                description:
                  "Soutien scolaire personnalisé, aide aux devoirs et ateliers éducatifs pour l'épanouissement des jeunes.",
                icon: BookOpen,
                color: "text-blue-500",
                bg: "bg-blue-500/10",
              },
              {
                title: "Intégration",
                description:
                  "Cours de langue (FR/NL), aide administrative et accompagnement social pour les nouveaux arrivants.",
                icon: Globe2,
                color: "text-emerald-500",
                bg: "bg-emerald-500/10",
              },
            ].map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.2 }}
                className="relative group rounded-2xl border p-8 hover:shadow-lg transition-all"
              >
                <div className={`inline-flex p-3 rounded-lg ${feature.bg} ${feature.color} mb-6`}>
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground mb-6">{feature.description}</p>
                <Link
                  href="/services"
                  className={`inline-flex items-center text-sm font-semibold ${feature.color} hover:underline`}
                >
                  En savoir plus <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-primary-foreground py-24">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-6">
            Passez à l'action
          </h2>
          <p className="text-xl opacity-90 max-w-2xl mx-auto mb-10">
            Il existe de nombreuses façons de soutenir TUSSNA. Chaque geste
            compte ! Devenez bénévole, faites un don ou devenez partenaire.
          </p>
          <Button size="lg" variant="secondary" className="h-12 px-8 text-base" asChild>
            <Link href="/contact">
              Nous contacter aujourd'hui
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
