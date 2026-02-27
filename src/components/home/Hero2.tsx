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
  ShieldCheck,
  Timer,
} from "lucide-react";

import { sampleProducts } from "./../../data/patholabProducts";
import Container from "../layout/Container";

export default function Hero() {
  const picks = sampleProducts.slice(0, 4);

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-blue-50" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="%233b82f6" fill-opacity="0.03"%3E%3Ccircle cx="50" cy="50" r="40"/%3E%3Ccircle cx="10" cy="10" r="8"/%3E%3Ccircle cx="90" cy="90" r="8"/%3E%3C/g%3E%3C/svg%3E")' }}>
      <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-transparent to-transparent" />
      <div className="pointer-events-none absolute right-[-120px] top-[-120px] h-[420px] w-[420px] rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute left-[-160px] bottom-[-160px] h-[480px] w-[480px] rounded-full bg-primary/10 blur-3xl" />

      <Container>
        <div className="grid grid-cols-1 items-center gap-10 pb-12 pt-6 md:grid-cols-2 md:pb-16">
          <div className="relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 rounded-full border bg-background/70 px-3 py-1 text-xs backdrop-blur"
            >
              <ShieldCheck className="h-4 w-4 text-primary" />
              <span className="text-muted-foreground">Trusted diagnostics</span>
              <Badge variant="secondary" className="rounded-full">New</Badge>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.05 }}
              className="mt-5 text-4xl font-semibold tracking-tight md:text-6xl"
            >
              Your Health, <span className="text-primary">Our Priority</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base"
            >
              Trusted diagnostics for a better tomorrow. Book tests online, visit a center, and get fast digital reports.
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
              <Button variant="outline" className="rounded-2xl">Learn More</Button>
            </motion.div>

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

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-[2.75rem] bg-gradient-to-br from-blue-50 to-blue-100 p-8">
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-200 rounded-full -mr-32 -mt-32 opacity-50" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-300 rounded-full -ml-24 -mb-24 opacity-50" />
              
              <Card className="relative rounded-[2.25rem] border bg-white shadow-lg">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <CardTitle className="text-base">Today's Picks</CardTitle>
                      <div className="mt-1 text-xs text-muted-foreground">Most booked tests this week</div>
                    </div>
                    <div className="grid h-10 w-10 place-items-center rounded-2xl bg-primary/10">
                      <ClipboardList className="h-5 w-5 text-primary" />
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-3">
                  {picks.map((p) => (
                    <div key={p.id} className="flex items-start gap-3 rounded-2xl border p-3 hover:bg-blue-50 transition-colors">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 text-primary" />
                      <div className="min-w-0">
                        <div className="truncate text-sm font-medium">{p.name}</div>
                        <div className="mt-1 text-xs text-muted-foreground">{p.category} • {p.turnaround}</div>
                      </div>
                    </div>
                  ))}

                  <div className="flex gap-2 pt-1">
                    <Button variant="outline" className="h-9 flex-1 rounded-2xl text-xs">Popular Tests</Button>
                    <Button className="h-9 flex-1 rounded-2xl text-xs">Up to 20% Off</Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
