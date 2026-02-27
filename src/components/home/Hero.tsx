import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Badge from "../ui/Badge";
import Button from "../ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/Card";
import {
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  FlaskConical,
  ShieldCheck,
  Timer,
} from "lucide-react";

import { sampleProducts } from "./../../data/patholabProducts";
import Container from "../layout/Container";

export default function Hero() {
  const picks = sampleProducts.slice(0, 4);

  return (
    <section className="relative overflow-hidden">
      {/* soft backdrop like the banner */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-transparent to-transparent" />
      <div className="pointer-events-none absolute right-[-120px] top-[-120px] h-[420px] w-[420px] rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute left-[-160px] bottom-[-160px] h-[480px] w-[480px] rounded-full bg-primary/10 blur-3xl" />

      <Container>
        
        {/* HERO */}
        <div className="grid grid-cols-1 items-center gap-10 pb-12 pt-6 md:grid-cols-2 md:pb-16">
          {/* Left copy */}
          <div className="relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 rounded-full border bg-background/70 px-3 py-1 text-xs backdrop-blur"
            >
              <ShieldCheck className="h-4 w-4 text-primary" />
              <span className="text-muted-foreground">Trusted diagnostics</span>
              <Badge variant="secondary" className="rounded-full">
                New
              </Badge>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.05 }}
              className="mt-5 text-4xl font-semibold tracking-tight md:text-6xl"
            >
              Your Health,{" "}
              <span className="text-primary">Our Priority</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base"
            >
              Trusted diagnostics for a better tomorrow. Book tests online, visit a
              center, and get fast digital reports.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.15 }}
              className="mt-6 flex flex-wrap gap-3"
            >
              <Button className="rounded-2xl">
                Book a Test <ChevronRight className="ml-1 h-4 w-4" />
              </Button>
              <Button variant="outline" className="rounded-2xl">
                Learn More
              </Button>
            </motion.div>

            {/* Trust bullets like screenshot */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2 }}
              className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-muted-foreground"
            >
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-primary" />
                Certified Labs
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                Accurate Results
              </span>
              <span className="inline-flex items-center gap-2">
                <Timer className="h-4 w-4 text-primary" />
                Fast Turnaround
              </span>
            </motion.div>
          </div>

          {/* Right banner visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            {/* “doctor/photo” feel using soft shapes (replace with real image if you have one) */}
            <div className="absolute -inset-10 -z-10 rounded-[2.75rem] bg-gradient-to-tr from-primary/20 via-transparent to-primary/10 blur-2xl" />
            <div className="relative overflow-hidden rounded-[2.75rem] border bg-background/70 backdrop-blur">
              <div className="absolute inset-0">
                <div className="absolute left-6 top-10 h-40 w-40 rounded-full bg-primary/10" />
                <div className="absolute bottom-10 left-10 h-28 w-28 rounded-full bg-primary/10" />
                <div className="absolute right-10 top-16 h-56 w-56 rounded-full bg-primary/10" />
              </div>

              <div className="relative grid grid-cols-1 gap-5 p-6 sm:grid-cols-[1fr_auto] sm:items-center">
                {/* subtle “photo” panel */}
                <div className="hidden sm:block">
                  <div className="relative h-[260px] w-[260px] overflow-hidden rounded-[2.25rem] bg-gradient-to-b from-muted/40 to-muted/10">
                    <div className="absolute inset-0 grid place-items-center">
                      <div className="grid h-28 w-28 place-items-center rounded-full bg-background shadow-sm">
                        <FlaskConical className="h-10 w-10 text-primary" />
                      </div>
                    </div>
                    <div className="absolute bottom-4 left-4 rounded-full border bg-background/80 px-3 py-1 text-xs text-muted-foreground backdrop-blur">
                      Lab Specialists
                    </div>
                  </div>
                </div>

                {/* Clipboard card like screenshot */}
                <Card className="w-full rounded-[2.25rem] border bg-background shadow-sm sm:w-[340px]">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <CardTitle className="text-base">Today’s Picks</CardTitle>
                        <div className="mt-1 text-xs text-muted-foreground">
                          Most booked tests this week
                        </div>
                      </div>
                      <div className="grid h-10 w-10 place-items-center rounded-2xl bg-primary/10">
                        <ClipboardList className="h-5 w-5 text-primary" />
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-3">
                    {picks.map((p) => (
                      <div
                        key={p.id}
                        className="flex items-start gap-3 rounded-2xl border p-3"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 text-primary" />
                        <div className="min-w-0">
                          <div className="truncate text-sm font-medium">{p.name}</div>
                          <div className="mt-1 text-xs text-muted-foreground">
                            {p.category} • {p.turnaround}
                          </div>
                        </div>
                      </div>
                    ))}

                    {/* Bottom pills like screenshot */}
                    <div className="flex gap-2 pt-1">
                      <Button
                        variant="outline"
                        className="h-9 flex-1 rounded-2xl text-xs"
                      >
                        Popular Tests
                      </Button>
                      <Button className="h-9 flex-1 rounded-2xl text-xs">
                        Up to 20% Off
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </motion.div>

          
        </div>
      </Container>
    </section>
  );
}