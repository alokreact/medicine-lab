import React, { useState } from "react";
import { Link } from "react-router-dom";
import { User, FileText, Settings, Upload, Download, Calendar } from "lucide-react";
import Navbar from "../components/layout/Navbar";
import Container from "../components/layout/Container";
import Button from "../components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/Card";

export default function Reports() {
  const [reports] = useState([
    { id: 1, name: "Blood Test Report", date: "2024-01-15", status: "Completed" },
    { id: 2, name: "X-Ray Report", date: "2024-01-10", status: "Completed" },
    { id: 3, name: "MRI Scan", date: "2024-01-05", status: "Pending" },
  ]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Container>
        <div className="py-8">
          <h1 className="text-2xl font-semibold mb-6">My Reports</h1>

          <div className="grid gap-6 md:grid-cols-4">
            <Card className="rounded-2xl md:col-span-1">
              <CardContent className="p-6">
                <div className="text-center mb-6">
                  <div className="mx-auto h-24 w-24 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <User className="h-12 w-12 text-primary" />
                  </div>
                  <h2 className="text-xl font-semibold">John Doe</h2>
                  <p className="text-sm text-muted-foreground mt-1">john.doe@example.com</p>
                </div>
                
                <nav className="space-y-2">
                  <Link to="/profile" className="flex items-center gap-3 px-4 py-2 rounded-2xl hover:bg-gray-100">
                    <User className="h-4 w-4" />
                    <span className="text-sm">Profile</span>
                  </Link>
                  <Link to="/reports" className="flex items-center gap-3 px-4 py-2 rounded-2xl bg-primary text-white">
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

            <div className="md:col-span-3 space-y-6">
              <Card className="rounded-2xl">
                <CardHeader>
                  <CardTitle>Upload New Report</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="border-2 border-dashed rounded-2xl p-8 text-center">
                    <Upload className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                    <p className="text-sm text-muted-foreground mb-4">
                      Drag and drop your report or click to browse
                    </p>
                    <Button className="rounded-2xl">Choose File</Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="rounded-2xl">
                <CardHeader>
                  <CardTitle>My Test Reports</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {reports.map((report) => (
                      <div key={report.id} className="flex items-center justify-between p-4 border rounded-2xl hover:bg-gray-50">
                        <div className="flex items-center gap-4">
                          <FileText className="h-8 w-8 text-primary" />
                          <div>
                            <h3 className="font-semibold">{report.name}</h3>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                              <Calendar className="h-3 w-3" />
                              <span>{report.date}</span>
                              <span className={`ml-2 px-2 py-0.5 rounded-full text-xs ${
                                report.status === "Completed" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"
                              }`}>
                                {report.status}
                              </span>
                            </div>
                          </div>
                        </div>
                        <Button variant="outline" className="rounded-2xl">
                          <Download className="h-4 w-4 mr-2" />
                          Download
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
