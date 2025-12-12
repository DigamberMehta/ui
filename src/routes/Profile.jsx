import { motion } from "framer-motion";
import {
  User,
  Mail,
  Award,
  TrendingUp,
  Clock,
  BookOpen,
  Target,
  Zap,
  GraduationCap,
  Moon,
  Sun,
  CheckCircle,
  Loader,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useTheme } from "@/context/ThemeContext";
import { activities } from "@/data/activities";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

export default function Profile() {
  const { theme, toggleTheme } = useTheme();

  // Calculate stats
  const totalActivities = activities.length;
  const completedActivities = activities.filter(
    (a) => a.status === "submitted"
  ).length;
  const inProgressActivities = activities.filter(
    (a) => a.status === "in-progress"
  ).length;
  const completionRate = Math.round(
    (completedActivities / totalActivities) * 100
  );

  const totalScore = activities
    .filter((a) => a.score !== null)
    .reduce((sum, a) => sum + a.score, 0);
  const totalMaxScore = activities
    .filter((a) => a.maxScore !== null && a.score !== null)
    .reduce((sum, a) => sum + a.maxScore, 0);
  const averageScore =
    totalMaxScore > 0 ? Math.round((totalScore / totalMaxScore) * 100) : 0;

  // Prepare chart data
  const activityTypeData = [
    {
      name: "Classes",
      value: activities.filter((a) => a.type === "class").length,
      color: "#6366f1",
    },
    {
      name: "Quizzes",
      value: activities.filter((a) => a.assessmentType === "quiz").length,
      color: "#f59e0b",
    },
    {
      name: "Assignments",
      value: activities.filter((a) => a.assessmentType === "assignment").length,
      color: "#8b5cf6",
    },
    {
      name: "Discussions",
      value: activities.filter((a) => a.assessmentType === "discussion").length,
      color: "#10b981",
    },
  ].filter((item) => item.value > 0);

  const progressData = [
    { name: "Completed", value: completedActivities, color: "#10b981" },
    { name: "In Progress", value: inProgressActivities, color: "#3b82f6" },
    {
      name: "Not Started",
      value: activities.filter(
        (a) => a.status === "not-started" || a.status === "upcoming"
      ).length,
      color: "#94a3b8",
    },
  ];

  const weeklyScores = activities
    .filter((a) => a.score !== null)
    .slice(0, 7)
    .map((a, index) => ({
      name: `Week ${index + 1}`,
      score: a.score,
      maxScore: a.maxScore,
    }));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="max-w-7xl mx-auto"
    >
      <div className="space-y-8">
        {/* Profile Header */}
        <Card className="overflow-hidden border-0 shadow-xl">
          <div className="h-32 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500" />
          <CardContent className="pt-0 pb-8">
            <div className="flex flex-col sm:flex-row items-center sm:items-end gap-6 -mt-16 sm:-mt-12">
              <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-4xl font-bold shadow-2xl ring-4 ring-white dark:ring-gray-900">
                DM
              </div>
              <div className="flex-1 text-center sm:text-left sm:pt-12">
                <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
                  Digamber Mehta
                </h1>
                <div className="flex flex-col sm:flex-row items-center gap-4 text-gray-600 dark:text-gray-400">
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    <span className="text-sm">digambermehta2603@gmail.com</span>
                  </div>
                  <Badge
                    variant="secondary"
                    className="text-sm px-3 py-1 flex items-center gap-1.5"
                  >
                    <GraduationCap className="h-3.5 w-3.5" />
                    Student
                  </Badge>
                  <Badge className="bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 text-sm px-3 py-1 flex items-center gap-1.5">
                    <Zap className="h-3.5 w-3.5" />
                    Active Learner
                  </Badge>
                </div>
              </div>
              <div className="sm:pt-12">
                <Button
                  variant="outline"
                  onClick={toggleTheme}
                  className="w-full sm:w-auto shadow-lg"
                  size="lg"
                >
                  {theme === "light" ? (
                    <>
                      <Moon className="h-4 w-4 mr-2" />
                      Dark Mode
                    </>
                  ) : (
                    <>
                      <Sun className="h-4 w-4 mr-2" />
                      Light Mode
                    </>
                  )}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="border-0 shadow-lg bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-semibold text-green-700 dark:text-green-400">
                  Completion Rate
                </CardTitle>
                <div className="p-2 bg-green-100 dark:bg-green-900/40 rounded-lg">
                  <TrendingUp className="h-5 w-5 text-green-600 dark:text-green-400" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold text-green-900 dark:text-green-100">
                  {completionRate}%
                </div>
                <p className="text-sm text-green-700 dark:text-green-400 mt-2">
                  {completedActivities} of {totalActivities} completed
                </p>
                <div className="mt-4 h-2.5 bg-green-200 dark:bg-green-900/40 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${completionRate}%` }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="h-full bg-gradient-to-r from-green-500 to-emerald-500 dark:from-green-400 dark:to-emerald-400"
                  />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="border-0 shadow-lg bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950/20 dark:to-orange-950/20">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-semibold text-amber-700 dark:text-amber-400">
                  Average Score
                </CardTitle>
                <div className="p-2 bg-amber-100 dark:bg-amber-900/40 rounded-lg">
                  <Award className="h-5 w-5 text-amber-600 dark:text-amber-400" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold text-amber-900 dark:text-amber-100">
                  {averageScore}%
                </div>
                <p className="text-sm text-amber-700 dark:text-amber-400 mt-2">
                  {totalScore} total points earned
                </p>
                <div className="mt-4 h-2.5 bg-amber-200 dark:bg-amber-900/40 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${averageScore}%` }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="h-full bg-gradient-to-r from-amber-500 to-orange-500 dark:from-amber-400 dark:to-orange-400"
                  />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/20 dark:to-indigo-950/20">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-semibold text-blue-700 dark:text-blue-400">
                  In Progress
                </CardTitle>
                <div className="p-2 bg-blue-100 dark:bg-blue-900/40 rounded-lg">
                  <Clock className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold text-blue-900 dark:text-blue-100">
                  {inProgressActivities}
                </div>
                <p className="text-sm text-blue-700 dark:text-blue-400 mt-2">
                  Active activities
                </p>
                <div className="mt-4 h-2.5 bg-blue-200 dark:bg-blue-900/40 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{
                      width: `${
                        (inProgressActivities / totalActivities) * 100
                      }%`,
                    }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 dark:from-blue-400 dark:to-indigo-400"
                  />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
          >
            <Card className="border-0 shadow-lg bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/20 dark:to-pink-950/20">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-semibold text-purple-700 dark:text-purple-400">
                  Total Activities
                </CardTitle>
                <div className="p-2 bg-purple-100 dark:bg-purple-900/40 rounded-lg">
                  <BookOpen className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold text-purple-900 dark:text-purple-100">
                  {totalActivities}
                </div>
                <p className="text-sm text-purple-700 dark:text-purple-400 mt-2">
                  Learning activities
                </p>
                <div className="mt-4 h-2.5 bg-purple-200 dark:bg-purple-900/40 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="h-full bg-gradient-to-r from-purple-500 to-pink-500 dark:from-purple-400 dark:to-pink-400"
                  />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Progress Distribution Chart */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  Progress Distribution
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={progressData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value, percent }) =>
                        `${name}: ${value} (${(percent * 100).toFixed(0)}%)`
                      }
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {progressData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>

          {/* Activity Types Chart */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                  Activity Types
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={activityTypeData}>
                    <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                      {activityTypeData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Performance Trend Chart */}
        {weeklyScores.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-green-600 dark:text-green-400" />
                  Performance Trend
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={weeklyScores}>
                    <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="score"
                      stroke="#10b981"
                      strokeWidth={3}
                      dot={{ fill: "#10b981", r: 6 }}
                      activeDot={{ r: 8 }}
                    />
                    <Line
                      type="monotone"
                      dataKey="maxScore"
                      stroke="#94a3b8"
                      strokeWidth={2}
                      strokeDasharray="5 5"
                      dot={{ fill: "#94a3b8", r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl">Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {activities
                  .filter(
                    (a) =>
                      a.status === "submitted" || a.status === "in-progress"
                  )
                  .slice(0, 5)
                  .map((activity, index) => (
                    <motion.div
                      key={activity.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.9 + index * 0.1 }}
                      className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 p-4 sm:p-5 rounded-xl bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800/50 dark:to-gray-800/30 hover:shadow-md transition-all duration-200"
                    >
                      <div className="flex items-center gap-3 sm:gap-4 flex-1 w-full">
                        <div
                          className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                            activity.type === "class"
                              ? "bg-indigo-100 dark:bg-indigo-900/30"
                              : "bg-amber-100 dark:bg-amber-900/30"
                          }`}
                        >
                          {activity.type === "class" ? (
                            <BookOpen
                              className={`h-5 w-5 sm:h-6 sm:w-6 ${
                                activity.type === "class"
                                  ? "text-indigo-600 dark:text-indigo-400"
                                  : "text-amber-600 dark:text-amber-400"
                              }`}
                            />
                          ) : (
                            <Award className="h-5 w-5 sm:h-6 sm:w-6 text-amber-600 dark:text-amber-400" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-sm sm:text-base text-gray-900 dark:text-white truncate">
                            {activity.title}
                          </p>
                          <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mt-0.5 sm:mt-1 truncate">
                            {activity.module}
                          </p>
                        </div>
                      </div>
                      <Badge
                        className={`${
                          activity.status === "submitted"
                            ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
                            : "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400"
                        } px-3 sm:px-4 py-1 flex items-center gap-1.5 text-xs sm:text-sm flex-shrink-0 self-start sm:self-center`}
                      >
                        {activity.status === "submitted" ? (
                          <>
                            <CheckCircle className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                            Completed
                          </>
                        ) : (
                          <>
                            <Loader className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                            In Progress
                          </>
                        )}
                      </Badge>
                    </motion.div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );
}
