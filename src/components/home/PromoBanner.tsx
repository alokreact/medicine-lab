import React from "react";
import { motion } from "framer-motion";
import { Percent, Clock, Award } from "lucide-react";
import Container from "../layout/Container";
import Button from "../ui/Button";

export default function PromoBanner() {
  return (
    <section className="py-8 bg-gradient-to-r from-blue-500 to-blue-600">
      <Container>
        <div className="grid gap-4 md:grid-cols-3">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white/10 backdrop-blur rounded-2xl p-6 text-white"
          >
            <Percent className="h-8 w-8 mb-3" />
            <h3 className="text-xl font-semibold mb-2">20% Off First Test</h3>
            <p className="text-sm text-white/80 mb-4">New customers get instant discount on their first booking</p>
            <Button variant="outline" className="rounded-2xl border-white text-white hover:bg-white hover:text-blue-600">
              Claim Offer
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white/10 backdrop-blur rounded-2xl p-6 text-white"
          >
            <Clock className="h-8 w-8 mb-3" />
            <h3 className="text-xl font-semibold mb-2">Same Day Results</h3>
            <p className="text-sm text-white/80 mb-4">Get your test results within 24 hours or less</p>
            <Button variant="outline" className="rounded-2xl border-white text-white hover:bg-white hover:text-blue-600">
              Learn More
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white/10 backdrop-blur rounded-2xl p-6 text-white"
          >
            <Award className="h-8 w-8 mb-3" />
            <h3 className="text-xl font-semibold mb-2">Certified Labs</h3>
            <p className="text-sm text-white/80 mb-4">All tests conducted in NABL certified laboratories</p>
            <Button variant="outline" className="rounded-2xl border-white text-white hover:bg-white hover:text-blue-600">
              View Labs
            </Button>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
