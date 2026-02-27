import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { Star, Clock, ShieldCheck, ArrowLeft } from "lucide-react";
import Navbar from "../components/layout/Navbar";
import Container from "../components/layout/Container";
import Button from "../components/ui/Button";
import Badge from "../components/ui/Badge";
import Toast from "../components/ui/Toast";
import { Card, CardContent } from "../components/ui/Card";
import { sampleProducts } from "../data/patholabProducts";
import { addToCart } from "../store/cartActions";

export default function ProductDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const [showToast, setShowToast] = useState(false);
  const product = sampleProducts.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <Toast message="Item added to cart!" show={showToast} onClose={() => setShowToast(false)} />
        <Container>
          <div className="py-20 text-center">
            <h1 className="text-2xl font-semibold">Product not found</h1>
            <Link to="/">
              <Button className="mt-4 rounded-2xl">Back to Home</Button>
            </Link>
          </div>
        </Container>
      </div>
    );
  }

  const handleAddToCart = () => {
    dispatch(addToCart(product));
    setShowToast(true);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Toast message="Item added to cart!" show={showToast} onClose={() => setShowToast(false)} />
      <Container>
        <div className="py-8">
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" />
            Back to Products
          </Link>

          <div className="mt-6 grid gap-8 md:grid-cols-2">
            <Card className="rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100 p-8">
              <div className="flex h-full items-center justify-center">
                <div className="text-center">
                  <div className="mx-auto grid h-32 w-32 place-items-center rounded-full bg-white shadow-lg">
                    <ShieldCheck className="h-16 w-16 text-primary" />
                  </div>
                  <div className="mt-4 text-sm text-muted-foreground">Certified Test</div>
                </div>
              </div>
            </Card>

            <div>
              <div className="flex flex-wrap gap-2 mb-3">
                {product.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="rounded-full">
                    {tag}
                  </Badge>
                ))}
              </div>

              <h1 className="text-3xl font-semibold">{product.name}</h1>
              
              <div className="mt-3 flex items-center gap-4 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-1">
                  <Star className="h-4 w-4 text-yellow-500" />
                  {product.rating.toFixed(1)} Rating
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {product.turnaround}
                </span>
              </div>

              <div className="mt-6">
                <div className="text-3xl font-bold text-primary">
                  ${product.price}
                </div>
                <div className="text-sm text-muted-foreground">One-time payment</div>
              </div>

              <p className="mt-6 text-muted-foreground">{product.description}</p>

              <Card className="mt-6 rounded-2xl">
                <CardContent className="p-4">
                  <h3 className="font-semibold mb-2">Test Details</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Category:</span>
                      <span>{product.category}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Turnaround:</span>
                      <span>{product.turnaround}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Rating:</span>
                      <span>{product.rating}/5.0</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="mt-6 flex gap-3">
                <Button className="flex-1 rounded-2xl" onClick={handleAddToCart}>
                  Add to Cart
                </Button>
                <Button variant="outline" className="flex-1 rounded-2xl">
                  Book Now
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="py-8 bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 rounded-2xl mt-8">
          <div className="text-center text-white px-6">
            <h2 className="text-2xl font-bold mb-2">Special Offer!</h2>
            <p className="text-lg mb-4">Get 15% off on your first test booking</p>
            <Button className="bg-white text-purple-600 hover:bg-gray-100 rounded-2xl">Claim Discount</Button>
          </div>
        </div>
      </Container>
    </div>
  );
}
