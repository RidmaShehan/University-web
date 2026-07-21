"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Bell, User, Settings, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";

interface NotificationItem {
  id: string;
  text: string;
  time: string;
  read: boolean;
}

export function AdminHeaderClient({ user }: { user: any }) {
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  
  const [notifications, setNotifications] = useState<NotificationItem[]>([
    { id: "1", text: "New student inquiry for Diploma in Digital Marketing from Chamara K.", time: "5 minutes ago", read: false },
    { id: "2", text: "New registration received for IELTS Preparation Course from Dilani S.", time: "1 hour ago", read: false },
    { id: "3", text: "System Alert: Database schema synchronized successfully with SQLite.", time: "2 hours ago", read: true },
    { id: "4", text: "New contact query received from general website form.", time: "1 day ago", read: true }
  ]);

  const notificationsRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  // Close dropdowns on clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (notificationsRef.current && !notificationsRef.current.contains(event.target as Node)) {
        setIsNotificationsOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const toggleRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: !n.read } : n));
  };

  const displayName = user?.name || "Admin User";
  const displayRole = user?.role === "SUPERADMIN" ? "Super Admin" : "Campus Admin";
  const displayAvatar = user?.avatar || "https://i.pravatar.cc/150?u=admin";

  return (
    <div className="flex items-center gap-6 ml-6">
      {/* Notification Bell */}
      <div className="relative" ref={notificationsRef}>
        <button 
          onClick={() => {
            setIsNotificationsOpen(!isNotificationsOpen);
            setIsProfileOpen(false);
          }}
          className={cn(
            "p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-full transition-colors relative",
            isNotificationsOpen && "bg-gray-150 text-gray-800"
          )}
          title="Notifications"
        >
          <Bell size={20} />
          {unreadCount > 0 && (
            <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-[10px] text-white font-extrabold flex items-center justify-center rounded-full border border-white animate-pulse">
              {unreadCount}
            </span>
          )}
        </button>

        {isNotificationsOpen && (
          <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg border border-gray-200 shadow-xl py-2 z-50 animate-fade-in">
            <div className="flex justify-between items-center px-4 py-2 border-b border-gray-100 mb-2">
              <span className="font-bold text-gray-800 text-sm">Notifications</span>
              {unreadCount > 0 && (
                <button 
                  onClick={markAllAsRead} 
                  className="text-xs text-[var(--brand-blue)] hover:underline font-semibold"
                >
                  Mark all as read
                </button>
              )}
            </div>

            <div className="max-h-64 overflow-y-auto space-y-1 px-2">
              {notifications.length === 0 ? (
                <div className="text-center py-6 text-xs text-gray-400">No notifications.</div>
              ) : (
                notifications.map((item) => (
                  <div 
                    key={item.id}
                    className={cn(
                      "p-2.5 rounded-md hover:bg-gray-50 transition-colors cursor-pointer text-xs relative flex gap-2.5 items-start",
                      !item.read && "bg-blue-50/40 hover:bg-blue-50/80"
                    )}
                    onClick={() => toggleRead(item.id)}
                  >
                    <span className={cn(
                      "w-2 h-2 rounded-full shrink-0 mt-1.5",
                      item.read ? "bg-gray-300" : "bg-[var(--brand-blue)]"
                    )} />
                    <div className="flex-1 space-y-0.5">
                      <p className={cn("text-gray-700 leading-normal", !item.read && "font-semibold text-gray-900")}>
                        {item.text}
                      </p>
                      <p className="text-[10px] text-gray-400 font-semibold">{item.time}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>

      {/* Profile Menu Trigger */}
      <div className="relative" ref={profileRef}>
        <button 
          onClick={() => {
            setIsProfileOpen(!isProfileOpen);
            setIsNotificationsOpen(false);
          }}
          className={cn(
            "flex items-center gap-3 p-1.5 rounded-full hover:bg-gray-100 transition-colors text-left",
            isProfileOpen && "bg-gray-100"
          )}
        >
          <div className="text-right hidden sm:block pl-2">
            <p className="text-sm font-semibold text-gray-900 leading-tight">{displayName}</p>
            <p className="text-[10px] text-gray-500 leading-tight font-medium uppercase tracking-wider">{displayRole}</p>
          </div>
          <div className="size-9 rounded-full bg-gray-200 overflow-hidden border border-gray-300 flex-shrink-0">
            <img src={displayAvatar} alt="Admin avatar" className="w-full h-full object-cover" />
          </div>
        </button>

        {isProfileOpen && (
          <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg border border-gray-200 shadow-xl py-1 z-50 animate-fade-in text-sm text-gray-700">
            <div className="px-4 py-2.5 border-b border-gray-100">
              <p className="font-bold text-gray-800 truncate">{displayName}</p>
              <p className="text-xs text-gray-500 truncate font-mono">{user?.email}</p>
            </div>
            
            <div className="p-1 space-y-0.5">
              <Link 
                href="/admin/profile" 
                onClick={() => setIsProfileOpen(false)}
                className="flex items-center gap-2.5 px-3 py-2 rounded-md hover:bg-gray-50 hover:text-gray-900 transition-colors"
              >
                <User size={16} className="text-gray-400" />
                <span>My Profile</span>
              </Link>
              <Link 
                href="/admin/settings" 
                onClick={() => setIsProfileOpen(false)}
                className="flex items-center gap-2.5 px-3 py-2 rounded-md hover:bg-gray-50 hover:text-gray-900 transition-colors"
              >
                <Settings size={16} className="text-gray-400" />
                <span>Settings</span>
              </Link>
            </div>

            <div className="border-t border-gray-100 p-1 mt-1">
              <Link 
                href="/admin/login" 
                onClick={() => setIsProfileOpen(false)}
                className="flex items-center gap-2.5 px-3 py-2 rounded-md hover:bg-rose-50 text-rose-600 hover:text-rose-700 transition-colors"
              >
                <LogOut size={16} className="text-rose-500" />
                <span className="font-medium">Sign Out</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
