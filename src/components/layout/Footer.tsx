import React from "react";
import { FlaskConical } from "lucide-react";
import  Badge  from "../ui/Badge";
import  Button  from "../ui/Button";
import  Input  from "../ui/Input";
import Container from "./Container";

export default function Footer() {
  return (
    <footer className="border-t bg-muted/20">
      <Container>
        <div className="py-12">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
            <div className="md:col-span-4">
              <div className="flex items-center gap-2">
                <div className="grid h-10 w-10 place-items-center rounded-2xl bg-primary/10">
                  <FlaskConical className="h-5 w-5 text-primary" />
                </div>
                <div className="leading-tight">
                  <div className="text-base font-semibold">PathoLab</div>
                  <div className="text-xs text-muted-foreground">Fast, accurate diagnostics</div>
                </div>
              </div>

              <p className="mt-4 max-w-sm text-sm text-muted-foreground">
                Book trusted lab tests online, visit a nearby center, and receive secure digital reports.
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                <Badge variant="secondary" className="rounded-full">Certified Labs</Badge>
                <Badge variant="secondary" className="rounded-full">Secure Reports</Badge>
                <Badge variant="secondary" className="rounded-full">Fast Turnaround</Badge>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6 md:col-span-5 md:grid-cols-3">
              <div>
                <div className="text-sm font-semibold">Products</div>
                <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                  <li><a className="hover:text-foreground" href="#">Blood tests</a></li>
                  <li><a className="hover:text-foreground" href="#">Wellness packages</a></li>
                  <li><a className="hover:text-foreground" href="#">Rapid tests</a></li>
                  <li><a className="hover:text-foreground" href="#">Home sample pickup</a></li>
                </ul>
              </div>

              <div>
                <div className="text-sm font-semibold">Company</div>
                <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                  <li><a className="hover:text-foreground" href="#">About</a></li>
                  <li><a className="hover:text-foreground" href="#">Locations</a></li>
                  <li><a className="hover:text-foreground" href="#">Careers</a></li>
                  <li><a className="hover:text-foreground" href="#">Press</a></li>
                </ul>
              </div>

              <div>
                <div className="text-sm font-semibold">Support</div>
                <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                  <li><a className="hover:text-foreground" href="#">Help center</a></li>
                  <li><a className="hover:text-foreground" href="#">Contact</a></li>
                  <li><a className="hover:text-foreground" href="#">Privacy</a></li>
                  <li><a className="hover:text-foreground" href="#">Terms</a></li>
                </ul>
              </div>
            </div>

            <div className="md:col-span-3">
              <div className="text-sm font-semibold">Get health tips</div>
              <p className="mt-2 text-sm text-muted-foreground">
                Monthly updates on new packages, preventive care, and offers.
              </p>

              <div className="mt-4 flex gap-2">
                <Input className="h-10 rounded-2xl" placeholder="Email address" />
                <Button className="h-10 rounded-2xl">Subscribe</Button>
              </div>

              <p className="mt-2 text-xs text-muted-foreground">
                By subscribing you agree to receive emails from PathoLab.
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-3 border-t pt-6 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
            <div>© {new Date().getFullYear()} PathoLab. All rights reserved.</div>
            <div className="flex flex-wrap gap-4">
              <a className="hover:text-foreground" href="#">Privacy</a>
              <a className="hover:text-foreground" href="#">Terms</a>
              <a className="hover:text-foreground" href="#">Contact</a>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}