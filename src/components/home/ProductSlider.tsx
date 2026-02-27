import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Container from "../layout/Container";
import ProductCard from "./ProductCard";
import Button from "../ui/Button";
import { sampleProducts } from "../../data/patholabProducts";

export default function ProductSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const itemsPerView = 3;
  const maxIndex = Math.max(0, sampleProducts.length - itemsPerView);

  const next = () => setCurrentIndex((prev) => Math.min(prev + 1, maxIndex));
  const prev = () => setCurrentIndex((prev) => Math.max(prev - 1, 0));

  return (
    <section className="py-12 bg-gray-50">
      <Container>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-semibold">Featured Products</h2>
            <p className="text-sm text-gray-500 mt-1">Popular tests and packages</p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              className="rounded-full h-10 w-10 p-0"
              onClick={prev}
              disabled={currentIndex === 0}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              className="rounded-full h-10 w-10 p-0"
              onClick={next}
              disabled={currentIndex === maxIndex}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="overflow-hidden">
          <div
            className="flex gap-4 transition-transform duration-300"
            style={{ transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)` }}
          >
            {sampleProducts.map((product) => (
              <div key={product.id} className="min-w-[calc(33.333%-0.67rem)]">
                <ProductCard product={product} colorful />
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
