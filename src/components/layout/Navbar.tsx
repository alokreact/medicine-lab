import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { FlaskConical, ShoppingCart } from "lucide-react";
import  Button  from "../ui/Button";
import Container from "./Container";

export default function Navbar() {
  const items = useSelector((state: any) => state.items);
  const totalItems = items.reduce((sum: number, item: any) => sum + item.quantity, 0);

  return (
    <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur">
      <Container>
        <div className="flex items-center justify-between gap-3 py-3">
          <div className="flex items-center gap-2">
            <div className="grid h-9 w-9 place-items-center rounded-2xl bg-primary/10">
              <FlaskConical className="h-5 w-5 text-primary" />
            </div>
            <div className="leading-tight">
              <div className="text-base font-semibold">PathoLab</div>
              <div className="text-xs text-muted-foreground">Fast, accurate diagnostics</div>
            </div>
          </div>

          <nav className="hidden items-center gap-2 md:flex">
            <Button variant="ghost" className="rounded-2xl">Services</Button>
            <Button variant="ghost" className="rounded-2xl">Locations</Button>
            <Button variant="ghost" className="rounded-2xl">Support</Button>
          </nav>

          <div className="flex items-center gap-2">
            <div className="relative">
              <Link to="/cart">
                <Button variant="outline" className="rounded-2xl">
                  <ShoppingCart className="h-4 w-4" />
                </Button>
              </Link>
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-primary text-xs text-white flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </div>
            <Link to="/signin">
              <Button variant="outline" className="rounded-2xl">Sign in</Button>
            </Link>
            <Button className="rounded-2xl">Book a test</Button>
          </div>
        </div>
      </Container>
    </header>
  );
}