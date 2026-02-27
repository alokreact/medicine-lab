import React, { useState } from "react";
import { Package, Calendar, MapPin, Eye, Download } from "lucide-react";
import Navbar from "../components/layout/Navbar";
import Container from "../components/layout/Container";
import Button from "../components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/Card";

export default function Orders() {
  const [selectedFilter, setSelectedFilter] = useState("all");

  const orders = [
    {
      id: "ORD-2024-001",
      date: "2024-02-10",
      tests: ["Complete Blood Count", "Lipid Profile"],
      total: 89.99,
      status: "Completed",
      location: "Main Lab Center",
      reportAvailable: true,
    },
    {
      id: "ORD-2024-002",
      date: "2024-02-08",
      tests: ["Thyroid Function Test"],
      total: 45.00,
      status: "Processing",
      location: "Home Collection",
      reportAvailable: false,
    },
    {
      id: "ORD-2024-003",
      date: "2024-02-05",
      tests: ["Diabetes Panel", "Vitamin D Test"],
      total: 120.50,
      status: "Completed",
      location: "Downtown Branch",
      reportAvailable: true,
    },
    {
      id: "ORD-2024-004",
      date: "2024-02-01",
      tests: ["Liver Function Test"],
      total: 55.00,
      status: "Cancelled",
      location: "Main Lab Center",
      reportAvailable: false,
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Completed":
        return "bg-green-100 text-green-700";
      case "Processing":
        return "bg-blue-100 text-blue-700";
      case "Cancelled":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const filteredOrders = selectedFilter === "all" 
    ? orders 
    : orders.filter(order => order.status.toLowerCase() === selectedFilter);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Container>
        <div className="py-8">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-semibold">My Orders</h1>
            <div className="flex gap-2">
              <Button
                variant={selectedFilter === "all" ? "default" : "outline"}
                className="rounded-2xl"
                onClick={() => setSelectedFilter("all")}
              >
                All
              </Button>
              <Button
                variant={selectedFilter === "completed" ? "default" : "outline"}
                className="rounded-2xl"
                onClick={() => setSelectedFilter("completed")}
              >
                Completed
              </Button>
              <Button
                variant={selectedFilter === "processing" ? "default" : "outline"}
                className="rounded-2xl"
                onClick={() => setSelectedFilter("processing")}
              >
                Processing
              </Button>
            </div>
          </div>

          <div className="space-y-4">
            {filteredOrders.map((order) => (
              <Card key={order.id} className="rounded-2xl">
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <Package className="h-5 w-5 text-primary" />
                        <h3 className="font-semibold">{order.id}</h3>
                        <span className={`text-xs px-3 py-1 rounded-full ${getStatusColor(order.status)}`}>
                          {order.status}
                        </span>
                      </div>
                      
                      <div className="ml-8 space-y-2">
                        <div className="text-sm">
                          <span className="font-medium">Tests: </span>
                          {order.tests.join(", ")}
                        </div>
                        
                        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            <span>{order.date}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            <span>{order.location}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-3">
                      <div className="text-right">
                        <div className="text-sm text-muted-foreground">Total Amount</div>
                        <div className="text-xl font-bold">${order.total.toFixed(2)}</div>
                      </div>
                      
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" className="rounded-2xl">
                          <Eye className="h-4 w-4 mr-1" />
                          View
                        </Button>
                        {order.reportAvailable && (
                          <Button size="sm" className="rounded-2xl">
                            <Download className="h-4 w-4 mr-1" />
                            Report
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredOrders.length === 0 && (
            <Card className="rounded-2xl">
              <CardContent className="p-12 text-center">
                <Package className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">No orders found</h3>
                <p className="text-muted-foreground">You don't have any {selectedFilter !== "all" ? selectedFilter : ""} orders yet.</p>
              </CardContent>
            </Card>
          )}
        </div>
      </Container>
    </div>
  );
}
