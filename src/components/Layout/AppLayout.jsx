import { useState } from "react";
import { Outlet, NavLink, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  User,
  Search,
  Menu,
  X,
  Moon,
  Sun,
  BookOpen,
  TrendingUp,
  Bell,
  Settings,
  LogOut,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { useTheme } from "@/context/ThemeContext";
import { cn } from "@/lib/utils";

const navItems = [
  { path: "/activities", label: "Activities", icon: LayoutDashboard },
  { path: "/profile", label: "Profile", icon: User },
];

const quickLinks = [
  { label: "My Courses", icon: BookOpen },
  { label: "Progress", icon: TrendingUp },
  { label: "Notifications", icon: Bell, badge: 3 },
];

export default function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();

  const getPageTitle = () => {
    if (location.pathname.startsWith("/activities/")) return "Activity Details";
    if (location.pathname === "/activities") return "Activities";
    if (location.pathname === "/profile") return "Profile";
    return "Learning Platform";
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Desktop Sidebar */}
      <aside className="hidden md:fixed md:inset-y-0 md:flex md:w-64 md:flex-col">
        <div className="flex flex-col flex-grow bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 overflow-y-auto">
          {/* Logo Section */}
          <div className="pt-5 pb-4 px-4 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-blue-600 dark:bg-blue-500 flex items-center justify-center">
                <Sparkles className="h-4 w-4 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-gray-900 dark:text-white">
                  LearnHub
                </h1>
              </div>
            </div>
          </div>

          {/* User Profile Card */}
          <div className="m-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold text-sm">
                DM
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-gray-900 dark:text-white truncate">
                  Digamber Mehta
                </p>
                <p className="text-xs text-gray-600 dark:text-gray-400 truncate">
                  Student
                </p>
              </div>
            </div>
          </div>

          {/* Main Navigation */}
          <nav className="flex-1 px-3 py-2 space-y-1">
            <p className="px-3 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase mb-2">
              Menu
            </p>
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  cn(
                    "group flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-all",
                    isActive
                      ? "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400"
                      : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    <item.icon className="h-4 w-4 mr-2" />
                    <span className="flex-1">{item.label}</span>
                  </>
                )}
              </NavLink>
            ))}

            {/* Quick Links */}
            <div className="mt-6">
              <p className="px-3 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase mb-2">
                Quick Links
              </p>
              {quickLinks.map((link) => (
                <button
                  key={link.label}
                  disabled
                  className="w-full group flex items-center px-3 py-2 text-sm font-medium rounded-lg text-gray-400 dark:text-gray-600 cursor-not-allowed opacity-60"
                >
                  <link.icon className="h-4 w-4 mr-2" />
                  <span className="flex-1 text-left">{link.label}</span>
                  {link.badge && (
                    <Badge variant="secondary" className="text-xs opacity-50">
                      {link.badge}
                    </Badge>
                  )}
                </button>
              ))}
            </div>
          </nav>

          {/* Bottom Actions */}
          <div className="p-3 space-y-1 border-t border-gray-200 dark:border-gray-700">
            <button
              disabled
              className="w-full group flex items-center px-3 py-2 text-sm font-medium rounded-lg text-gray-400 dark:text-gray-600 cursor-not-allowed opacity-60"
            >
              <Settings className="h-4 w-4 mr-2" />
              <span>Settings</span>
            </button>
            <button
              disabled
              className="w-full group flex items-center px-3 py-2 text-sm font-medium rounded-lg text-gray-400 dark:text-gray-600 cursor-not-allowed opacity-60"
            >
              <LogOut className="h-4 w-4 mr-2" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="md:pl-64 flex flex-col flex-1">
        {/* Top Bar */}
        <header className="sticky top-0 z-10 flex-shrink-0 flex h-16 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
          <div className="flex-1 px-4 flex items-center justify-between">
            <div className="flex items-center flex-1">
              {/* Mobile menu button */}
              <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="md:hidden">
                    <Menu className="h-6 w-6" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-64 p-0">
                  <div className="flex flex-col h-full bg-white dark:bg-gray-800">
                    <div className="pt-5 pb-4 px-4 border-b border-gray-200 dark:border-gray-700">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-blue-600 dark:bg-blue-500 flex items-center justify-center">
                          <Sparkles className="h-4 w-4 text-white" />
                        </div>
                        <h1 className="text-lg font-bold text-gray-900 dark:text-white">
                          LearnHub
                        </h1>
                      </div>
                    </div>

                    <div className="m-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700">
                      <div className="flex items-center gap-2">
                        <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold text-sm">
                          DM
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-semibold text-gray-900 dark:text-white truncate">
                            Digamber Mehta
                          </p>
                          <p className="text-xs text-gray-600 dark:text-gray-400 truncate">
                            Student
                          </p>
                        </div>
                      </div>
                    </div>

                    <nav className="flex-1 px-3 py-2 space-y-1">
                      <p className="px-3 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase mb-2">
                        Menu
                      </p>
                      {navItems.map((item) => (
                        <NavLink
                          key={item.path}
                          to={item.path}
                          onClick={() => setSidebarOpen(false)}
                          className={({ isActive }) =>
                            cn(
                              "group flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-all",
                              isActive
                                ? "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400"
                                : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                            )
                          }
                        >
                          <item.icon className="h-4 w-4 mr-2" />
                          {item.label}
                        </NavLink>
                      ))}
                    </nav>
                  </div>
                </SheetContent>
              </Sheet>

              <h2 className="ml-4 text-xl font-semibold text-gray-900 dark:text-white">
                {getPageTitle()}
              </h2>
            </div>

            <div className="flex items-center space-x-4">
              {/* Theme Toggle */}
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleTheme}
                className="rounded-full"
              >
                {theme === "light" ? (
                  <Moon className="h-5 w-5" />
                ) : (
                  <Sun className="h-5 w-5" />
                )}
              </Button>

              {/* Profile Button */}
              <NavLink to="/profile">
                <Button variant="ghost" size="icon" className="rounded-full">
                  <User className="h-5 w-5" />
                </Button>
              </NavLink>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 pb-20 md:pb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="w-full px-4 sm:px-6 lg:px-8 py-8"
          >
            <Outlet />
          </motion.div>
        </main>

        {/* Mobile Bottom Navigation */}
        <nav className="md:hidden fixed bottom-0 left-0 right-0 z-10 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
          <div className="flex justify-around items-center h-16">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  cn(
                    "flex flex-col items-center justify-center flex-1 h-full transition-colors",
                    isActive
                      ? "text-blue-600 dark:text-blue-400"
                      : "text-gray-600 dark:text-gray-400"
                  )
                }
              >
                <item.icon className="h-6 w-6 mb-1" />
                <span className="text-xs font-medium">{item.label}</span>
              </NavLink>
            ))}
          </div>
        </nav>
      </div>
    </div>
  );
}
