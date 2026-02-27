import React, { useState } from "react";
import { Calendar, Clock, MapPin, User, Phone, FileText } from "lucide-react";
import Navbar from "../components/layout/Navbar";
import Container from "../components/layout/Container";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/Card";

export default function Appointments() {
  const [formData, setFormData] = useState({
    testName: "",
    patientName: "",
    phone: "",
    date: "",
    time: "",
    location: "",
    notes: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Appointment booked:", formData);
  };

  const upcomingAppointments = [
    { id: 1, test: "Complete Blood Count", date: "2024-02-15", time: "10:00 AM", location: "Main Lab Center", status: "Confirmed" },
    { id: 2, test: "Lipid Profile", date: "2024-02-20", time: "2:30 PM", location: "Downtown Branch", status: "Pending" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Container>
        <div className="py-8">
          <h1 className="text-2xl font-semibold mb-6">Book Appointment</h1>

          <div className="grid gap-6 lg:grid-cols-3">
            <Card className="rounded-2xl lg:col-span-2">
              <CardHeader>
                <CardTitle>Schedule Your Test</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Test Name</label>
                    <div className="relative">
                      <FileText className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                      <Input
                        name="testName"
                        value={formData.testName}
                        onChange={handleChange}
                        className="pl-9 rounded-2xl"
                        placeholder="Select or enter test name"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Patient Name</label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                      <Input
                        name="patientName"
                        value={formData.patientName}
                        onChange={handleChange}
                        className="pl-9 rounded-2xl"
                        placeholder="Enter patient name"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Phone Number</label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                      <Input
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="pl-9 rounded-2xl"
                        placeholder="+1 234 567 8900"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <label className="block text-sm font-medium mb-2">Date</label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                        <Input
                          name="date"
                          type="date"
                          value={formData.date}
                          onChange={handleChange}
                          className="pl-9 rounded-2xl"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Time</label>
                      <div className="relative">
                        <Clock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                        <Input
                          name="time"
                          type="time"
                          value={formData.time}
                          onChange={handleChange}
                          className="pl-9 rounded-2xl"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Location</label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                      <select
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        className="w-full pl-9 pr-3 py-2 border rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary"
                        required
                      >
                        <option value="">Select location</option>
                        <option value="main">Main Lab Center</option>
                        <option value="downtown">Downtown Branch</option>
                        <option value="home">Home Sample Collection</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Additional Notes</label>
                    <textarea
                      name="notes"
                      value={formData.notes}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary"
                      rows={3}
                      placeholder="Any special instructions or requirements"
                    />
                  </div>

                  <Button type="submit" className="w-full rounded-2xl">
                    Book Appointment
                  </Button>
                </form>
              </CardContent>
            </Card>

            <div className="space-y-6">
              <Card className="rounded-2xl">
                <CardHeader>
                  <CardTitle>Upcoming Appointments</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {upcomingAppointments.map((apt) => (
                    <div key={apt.id} className="p-3 border rounded-2xl">
                      <h4 className="font-semibold text-sm">{apt.test}</h4>
                      <div className="mt-2 space-y-1 text-xs text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <Calendar className="h-3 w-3" />
                          <span>{apt.date}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="h-3 w-3" />
                          <span>{apt.time}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="h-3 w-3" />
                          <span>{apt.location}</span>
                        </div>
                      </div>
                      <div className="mt-2">
                        <span className={`text-xs px-2 py-1 rounded-full ${apt.status === 'Confirmed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                          {apt.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
