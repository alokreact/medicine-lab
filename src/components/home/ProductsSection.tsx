import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, SlidersHorizontal } from "lucide-react";

import { Card, CardContent } from "../ui/Card";
import  Button  from "../ui/Button";
import  Input  from "../ui/Input";
// import { Tabs, TabsList, TabsTrigger } from "../ui/tabs";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";

import Container from "../layout/Container";
import ProductCard from "./ProductCard";
import { CATEGORIES, sampleProducts, type Category } from "../../data/patholabProducts";

export default function ProductsSection() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category>("All");
  const [sort, setSort] = useState<"featured" | "priceLow" | "priceHigh" | "rating">("featured");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    let list = sampleProducts.filter((p) => {
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q));
      const matchesCategory = category === "All" ? true : p.category === category;
      return matchesQuery && matchesCategory;
    });

    if (sort === "priceLow") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "priceHigh") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "rating") list = [...list].sort((a, b) => b.rating - a.rating);

    return list;
  }, [query, category, sort]);

  return (
    <section>
      <Container>
        <div className="pb-16">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">Test packages & products</h2>
              <p className="mt-1 text-sm text-gray-500">Search, filter, and book in minutes.</p>
            </div>

            <div className="flex w-full flex-col gap-3 md:w-auto md:flex-row md:items-center">
              <div className="relative w-full md:w-[340px]">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
                <Input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search CBC, Vitamin D, bundles…"
                  className="h-10 rounded-2xl pl-9"
                />
              </div>

              <div className="flex items-center gap-2">
                <div className="inline-flex items-center gap-2 text-xs text-gray-500">
                  <SlidersHorizontal className="h-4 w-4" />
                  <span className="hidden sm:inline">Sort</span>
                </div>

                {/* <Select value={sort} onValueChange={(v) => setSort(v as any)}>
                  <SelectTrigger className="h-10 w-[180px] rounded-2xl">
                    <SelectValue placeholder="Sort" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="featured">Featured</SelectItem>
                    <SelectItem value="rating">Top rated</SelectItem>
                    <SelectItem value="priceLow">Price: low to high</SelectItem>
                    <SelectItem value="priceHigh">Price: high to low</SelectItem>
                  </SelectContent>
                </Select> */}
              </div>
            </div>
          </div>

          <div className="mt-5">
            {/* <Tabs value={category} onValueChange={(v) => setCategory(v as Category)}>
              <TabsList className="flex h-auto flex-wrap justify-start gap-2 bg-transparent p-0">
                {CATEGORIES.map((c) => (
                  <TabsTrigger
                    key={c}
                    value={c}
                    className="rounded-2xl border bg-background px-4 py-2 text-xs data-[state=active]:border-primary data-[state=active]:bg-blue-50"
                  >
                    {c}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs> */}
          </div>

          <div className="mt-6">
            <AnimatePresence mode="popLayout">
              <motion.div
                key={`${category}-${sort}-${query}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
              >
                {filtered.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}

                {filtered.length === 0 && (
                  <Card className="col-span-full rounded-2xl">
                    <CardContent className="p-10 text-center">
                      <div className="text-sm font-medium">No matches found</div>
                      <div className="mt-1 text-sm text-gray-500">
                        Try a different keyword or switch categories.
                      </div>
                      <div className="mt-4 flex justify-center gap-2">
                        <Button variant="outline" className="rounded-2xl" onClick={() => setQuery("")}>
                          Clear search
                        </Button>
                        <Button className="rounded-2xl" onClick={() => setCategory("All")}>
                          Show all
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </section>
  );
}