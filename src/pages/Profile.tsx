import React, { useState } from "react";
import { Link } from "react-router-dom";
import { User, Mail, Phone, MapPin, Calendar, FileText, Settings } from "lucide-react";
import Navbar from "../components/layout/Navbar";
import Container from "../components/layout/Container";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/Card";

export default function Profile() {
  const [formData, setFormData] = useState({
    name: "John Doe",
    email: "john.doe@example.com",
    phone: "+1 234 567 8900",
    address: "123 Main St, City, State",
    dob: "1990-01-01",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Profile updated:", formData);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Container>
        <div className="py-8">
          <h1 className="text-2xl font-semibold mb-6">My Profile</h1>

          <div className="grid gap-6 md:grid-cols-4">
            <Card className="rounded-2xl md:col-span-1">
              <CardContent className="p-6">
                <div className="text-center mb-6">
                  <div className="mx-auto h-24 w-24 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <User className="h-12 w-12 text-primary" />
                  </div>
                  <h2 className="text-xl font-semibold">{formData.name}</h2>
                  <p className="text-sm text-muted-foreground mt-1">{formData.email}</p>
                </div>
                
                <nav className="space-y-2">
                  <Link to="/profile" className="flex items-center gap-3 px-4 py-2 rounded-2xl bg-primary text-white">
                    <User className="h-4 w-4" />
                    <span className="text-sm">Profile</span>
                  </Link>
                  <Link to="/reports" className="flex items-center gap-3 px-4 py-2 rounded-2xl hover:bg-gray-100">
                    <FileText className="h-4 w-4" />
                    <span className="text-sm">My Reports</span>
                  </Link>
                  <Link to="/settings" className="flex items-center gap-3 px-4 py-2 rounded-2xl hover:bg-gray-100">
                    <Settings className="h-4 w-4" />
                    <span className="text-sm">Settings</span>
                  </Link>
                </nav>
              </CardContent>
            </Card>

            <Card className="rounded-2xl md:col-span-3">
              <CardHeader>
                <CardTitle>Personal Information</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                      <Input
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="pl-9 rounded-2xl"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Email</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                      <Input
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="pl-9 rounded-2xl"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Phone</label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                      <Input
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="pl-9 rounded-2xl"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Address</label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                      <Input
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        className="pl-9 rounded-2xl"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Date of Birth</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                      <Input
                        name="dob"
                        type="date"
                        value={formData.dob}
                        onChange={handleChange}
                        className="pl-9 rounded-2xl"
                      />
                    </div>
                  </div>

                  <div className="flex gap-3 pt-4">
                    <Button type="submit" className="flex-1 rounded-2xl">
                      Save Changes
                    </Button>
                    <Button type="button" variant="outline" className="flex-1 rounded-2xl">
                      Cancel
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </Container>
    </div>
  );
}
