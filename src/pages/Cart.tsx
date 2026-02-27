import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { Trash2, ShoppingBag } from "lucide-react";
import Navbar from "../components/layout/Navbar";
import Container from "../components/layout/Container";
import Button from "../components/ui/Button";
import { Card, CardContent } from "../components/ui/Card";
import { removeFromCart, clearCart } from "../store/cartActions";

export default function Cart() {
  const dispatch = useDispatch();
  const items = useSelector((state: any) => state.items);
  
  const totalItems = items.reduce((sum: number, item: any) => sum + item.quantity, 0);
  const totalPrice = items.reduce((sum: number, item: any) => sum + item.price * item.quantity, 0);

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <Container>
          <div className="py-20 text-center">
            <ShoppingBag className="mx-auto h-16 w-16 text-muted-foreground" />
            <h1 className="mt-4 text-2xl font-semibold">Your cart is empty</h1>
            <p className="mt-2 text-muted-foreground">Add some tests to get started</p>
            <Link to="/">
              <Button className="mt-6 rounded-2xl">Browse Products</Button>
            </Link>
          </div>
        </Container>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Container>
        <div className="py-8">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-semibold">Shopping Cart ({totalItems} items)</h1>
            <Button variant="outline" className="rounded-2xl" onClick={() => dispatch(clearCart())}>
              Clear Cart
            </Button>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-4">
              {items.map((item: any) => (
                <Card key={item.id} className="rounded-2xl">
                  <CardContent className="p-4">
                    <div className="flex gap-4">
                      <div className="flex-1">
                        <h3 className="font-semibold">{item.name}</h3>
                        <p className="text-sm text-muted-foreground mt-1">{item.category}</p>
                        <div className="mt-2 flex items-center gap-4">
                          <span className="text-sm">Quantity: {item.quantity}</span>
                          <span className="text-sm font-semibold">${item.price} each</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold">${(item.price * item.quantity).toFixed(2)}</div>
                        <Button
                          variant="outline"
                          size="sm"
                          className="mt-2 rounded-2xl"
                          onClick={() => dispatch(removeFromCart(item.id))}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div>
              <Card className="rounded-2xl sticky top-24">
                <CardContent className="p-6">
                  <h2 className="text-lg font-semibold mb-4">Order Summary</h2>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span>${totalPrice.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Tax</span>
                      <span>${(totalPrice * 0.1).toFixed(2)}</span>
                    </div>
                    <div className="border-t pt-2 mt-2">
                      <div className="flex justify-between text-lg font-bold">
                        <span>Total</span>
                        <span>${(totalPrice * 1.1).toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                  <Button className="w-full mt-6 rounded-2xl">Proceed to Checkout</Button>
                  <Link to="/">
                    <Button variant="outline" className="w-full mt-2 rounded-2xl">
                      Continue Shopping
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
