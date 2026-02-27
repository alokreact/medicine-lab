import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { useDispatch } from "react-redux";
import  Badge  from "../ui/Badge";
import  Button  from "../ui/Button";
import { Card, CardContent } from "../ui/Card";
import Toast from "../ui/Toast";
import type  { Product } from "../../data/patholabProducts";
import { addToCart } from "../../store/cartActions";
const formatUSD = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);

const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n));

export default function ProductCard({ product, colorful }: { product: Product; colorful?: boolean }) {
  const dispatch = useDispatch();
  const [showToast, setShowToast] = useState(false);
  const pct = clamp((product.rating / 5) * 100, 0, 100);

  const colors = [
    "bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200",
    "bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200",
    "bg-gradient-to-br from-green-50 to-green-100 border-green-200",
    "bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200",
  ];
  const colorClass = colorful ? colors[Math.floor(Math.random() * colors.length)] : "";

  const handleAddToCart = () => {
    dispatch(addToCart(product));
    setShowToast(true);
  };

  return (
    <>
      <Toast message="Item added to cart!" show={showToast} onClose={() => setShowToast(false)} />
      <motion.div layout initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <Card className={`group overflow-hidden rounded-2xl border ${colorClass}`}>
        <div className="h-2 w-full bg-primary/20" />

        <CardContent className="p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="text-sm font-semibold leading-snug">{product.name}</div>
              <div className="mt-1 text-xs text-muted-foreground">
                {product.category} • {product.turnaround}
              </div>
            </div>

            <div className="text-right">
              <div className="text-sm font-semibold">{formatUSD(product.price)}</div>
              <div className="mt-1 inline-flex items-center gap-1 text-xs text-muted-foreground">
                <Star className="h-3.5 w-3.5" />
                <span>{product.rating.toFixed(1)}</span>
              </div>
            </div>
          </div>

          <p className="mt-3 text-sm text-muted-foreground">{product.description}</p>

          <div className="mt-3 flex flex-wrap gap-1">
            {product.tags.map((t) => (
              <Badge key={t} variant="secondary" className="rounded-full text-[10px]">
                {t}
              </Badge>
            ))}
          </div>

          <div className="mt-4">
            <div className="h-2 w-full rounded-full bg-muted">
              <div className="h-2 rounded-full bg-primary/60" style={{ width: `${pct}%` }} />
            </div>
            <div className="mt-1 text-xs text-muted-foreground">Customer satisfaction</div>
          </div>

          <div className="mt-5 flex gap-2">
            <Button className="flex-1 rounded-2xl" onClick={handleAddToCart}>Add to Cart</Button>
            <Link to={`/product/${product.id}`}>
              <Button variant="outline" className="rounded-2xl">Details</Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </motion.div>
    </>
  );
}