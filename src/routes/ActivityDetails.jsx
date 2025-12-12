import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Clock, Calendar, Award, BookOpen } from "lucide-react";
import { activities } from "@/data/activities";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  getActivityStatus,
  getStatusColor,
  getActivityCTA,
  formatDueDate,
} from "@/utils/activityUtils";
import { cn } from "@/lib/utils";

export default function ActivityDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const activity = activities.find((a) => a.id === parseInt(id));

  if (!activity) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
          Activity Not Found
        </h2>
        <Button onClick={() => navigate("/activities")}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Activities
        </Button>
      </div>
    );
  }

  const status = getActivityStatus(activity);
  const ctaText = getActivityCTA(activity);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="mb-6">
        <Button
          variant="ghost"
          onClick={() => navigate("/activities")}
          className="mb-4"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Activities
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <CardTitle className="text-3xl mb-2">
                    {activity.title}
                  </CardTitle>
                  <CardDescription className="text-base">
                    {activity.module}
                  </CardDescription>
                </div>
                <Badge
                  className={cn("text-sm px-3 py-1", getStatusColor(status))}
                >
                  {status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                {activity.description}
              </p>
            </CardContent>
          </Card>

          <Card>
            <Tabs defaultValue="overview" className="w-full">
              <CardHeader>
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="steps">Steps</TabsTrigger>
                  <TabsTrigger value="resources">Resources</TabsTrigger>
                </TabsList>
              </CardHeader>
              <CardContent>
                <TabsContent value="overview" className="space-y-4 mt-4">
                  <div>
                    <h3 className="font-semibold text-lg mb-3">
                      Learning Objectives
                    </h3>
                    <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
                      <li>Understand core concepts and principles</li>
                      <li>Apply knowledge through practical examples</li>
                      <li>Demonstrate proficiency in the subject matter</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-3">
                      Prerequisites
                    </h3>
                    <p className="text-gray-700 dark:text-gray-300">
                      Basic understanding of previous module content is
                      recommended.
                    </p>
                  </div>
                </TabsContent>

                <TabsContent value="steps" className="space-y-4 mt-4">
                  <div className="space-y-4">
                    {[1, 2, 3].map((step) => (
                      <div key={step} className="flex gap-4">
                        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 font-semibold shrink-0">
                          {step}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium mb-1">Step {step}</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            Complete this section to progress through the
                            activity.
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="resources" className="space-y-4 mt-4">
                  <div className="space-y-3">
                    <a
                      href="#"
                      className="block p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <BookOpen className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                        <div>
                          <p className="font-medium">Reading Material</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            Supplementary documentation and guides
                          </p>
                        </div>
                      </div>
                    </a>
                    <a
                      href="#"
                      className="block p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <BookOpen className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                        <div>
                          <p className="font-medium">Video Tutorial</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            Step-by-step video walkthrough
                          </p>
                        </div>
                      </div>
                    </a>
                  </div>
                </TabsContent>
              </CardContent>
            </Tabs>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Activity Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-3">
                <div
                  className={cn(
                    "p-2 rounded-lg",
                    activity.type === "class"
                      ? "bg-indigo-100 dark:bg-indigo-900/30"
                      : "bg-amber-100 dark:bg-amber-900/30"
                  )}
                >
                  <BookOpen
                    className={cn(
                      "h-5 w-5",
                      activity.type === "class"
                        ? "text-indigo-600 dark:text-indigo-400"
                        : "text-amber-600 dark:text-amber-400"
                    )}
                  />
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Type
                  </p>
                  <p className="font-medium">
                    {activity.type === "class"
                      ? "Class"
                      : activity.assessmentType}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-purple-100 dark:bg-purple-900/30">
                  <Calendar className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Due Date
                  </p>
                  <p className="font-medium">
                    {formatDueDate(activity.dueDate)}
                  </p>
                </div>
              </div>

              {activity.type === "class" && activity.durationMins && (
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-green-100 dark:bg-green-900/30">
                    <Clock className="h-5 w-5 text-green-600 dark:text-green-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Duration
                    </p>
                    <p className="font-medium">
                      {activity.durationMins} minutes
                    </p>
                  </div>
                </div>
              )}

              {activity.type === "assessment" && (
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-orange-100 dark:bg-orange-900/30">
                    <Award className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Score
                    </p>
                    <p className="font-medium">
                      {activity.score !== null
                        ? `${activity.score}/${activity.maxScore}`
                        : `Out of ${activity.maxScore}`}
                    </p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          <Button
            size="lg"
            className="w-full"
            variant={status === "submitted" ? "outline" : "default"}
          >
            {ctaText}
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
