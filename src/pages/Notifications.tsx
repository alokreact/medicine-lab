import React, { useState } from "react";
import { Bell, CheckCheck, Trash2, FileText, Calendar, Package, Tag } from "lucide-react";
import Navbar from "../components/layout/Navbar";
import Container from "../components/layout/Container";
import Button from "../components/ui/Button";
import { Card, CardContent } from "../components/ui/Card";

export default function Notifications() {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: "report",
      title: "Lab Report Ready",
      message: "Your Complete Blood Count report is now available for download.",
      time: "2 hours ago",
      read: false,
      icon: FileText,
    },
    {
      id: 2,
      type: "appointment",
      title: "Appointment Reminder",
      message: "Your Lipid Profile test is scheduled for tomorrow at 10:00 AM.",
      time: "5 hours ago",
      read: false,
      icon: Calendar,
    },
    {
      id: 3,
      type: "order",
      title: "Order Confirmed",
      message: "Your order #ORD-2024-005 has been confirmed and is being processed.",
      time: "1 day ago",
      read: true,
      icon: Package,
    },
    {
      id: 4,
      type: "offer",
      title: "Special Offer",
      message: "Get 20% off on Diabetes Panel. Use code: HEALTH20",
      time: "2 days ago",
      read: true,
      icon: Tag,
    },
    {
      id: 5,
      type: "report",
      title: "Sample Collected",
      message: "Your sample has been collected successfully and sent to the lab.",
      time: "3 days ago",
      read: true,
      icon: FileText,
    },
  ]);

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAsRead = (id: number) => {
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    ));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const deleteNotification = (id: number) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "report":
        return "bg-blue-100 text-blue-600";
      case "appointment":
        return "bg-green-100 text-green-600";
      case "order":
        return "bg-purple-100 text-purple-600";
      case "offer":
        return "bg-orange-100 text-orange-600";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Container>
        <div className="py-8 max-w-3xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-semibold">Notifications</h1>
              {unreadCount > 0 && (
                <p className="text-sm text-muted-foreground mt-1">
                  You have {unreadCount} unread notification{unreadCount > 1 ? 's' : ''}
                </p>
              )}
            </div>
            {unreadCount > 0 && (
              <Button variant="outline" className="rounded-2xl" onClick={markAllAsRead}>
                <CheckCheck className="h-4 w-4 mr-2" />
                Mark all as read
              </Button>
            )}
          </div>

          <div className="space-y-3">
            {notifications.map((notification) => {
              const Icon = notification.icon;
              return (
                <Card 
                  key={notification.id} 
                  className={`rounded-2xl ${!notification.read ? 'border-primary/50 bg-primary/5' : ''}`}
                >
                  <CardContent className="p-4">
                    <div className="flex gap-4">
                      <div className={`flex-shrink-0 h-10 w-10 rounded-full ${getTypeColor(notification.type)} flex items-center justify-center`}>
                        <Icon className="h-5 w-5" />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex-1">
                            <h3 className="font-semibold text-sm">{notification.title}</h3>
                            <p className="text-sm text-muted-foreground mt-1">{notification.message}</p>
                            <p className="text-xs text-muted-foreground mt-2">{notification.time}</p>
                          </div>
                          
                          <div className="flex gap-1">
                            {!notification.read && (
                              <button
                                onClick={() => markAsRead(notification.id)}
                                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                                title="Mark as read"
                              >
                                <CheckCheck className="h-4 w-4 text-gray-500" />
                              </button>
                            )}
                            <button
                              onClick={() => deleteNotification(notification.id)}
                              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                              title="Delete"
                            >
                              <Trash2 className="h-4 w-4 text-gray-500" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {notifications.length === 0 && (
            <Card className="rounded-2xl">
              <CardContent className="p-12 text-center">
                <Bell className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">No notifications</h3>
                <p className="text-muted-foreground">You're all caught up!</p>
              </CardContent>
            </Card>
          )}
        </div>
      </Container>
    </div>
  );
}
