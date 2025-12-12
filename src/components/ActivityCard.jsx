import { motion } from "framer-motion";
import { Clock, Award, Calendar } from "lucide-react";
import { useNavigate } from "react-router-dom";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  getActivityStatus,
  getStatusColor,
  getActivityCTA,
  formatDueDate,
} from "@/utils/activityUtils";
import { cn } from "@/lib/utils";

export default function ActivityCard({ activity, index }) {
  const navigate = useNavigate();
  const status = getActivityStatus(activity);
  const ctaText = getActivityCTA(activity);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      whileHover={{ scale: 1.02 }}
      className="h-full"
    >
      <Card
        className="h-full flex flex-col hover:shadow-lg transition-shadow duration-300 cursor-pointer"
        onClick={() => navigate(`/activities/${activity.id}`)}
      >
        <CardHeader>
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white line-clamp-2">
                {activity.title}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                {activity.module}
              </p>
            </div>
            <Badge className={cn("shrink-0", getStatusColor(status))}>
              {status}
            </Badge>
          </div>
        </CardHeader>

        <CardContent className="flex-1">
          <div className="space-y-3">
            <div className="flex items-center gap-4 text-sm">
              <span
                className={cn(
                  "px-3 py-1 rounded-lg font-medium",
                  activity.type === "class"
                    ? "bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-400"
                    : "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400"
                )}
              >
                {activity.type === "class" ? "Class" : activity.assessmentType}
              </span>
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex items-center text-gray-600 dark:text-gray-400">
                <Calendar className="h-4 w-4 mr-2 shrink-0" />
                <span>{formatDueDate(activity.dueDate)}</span>
              </div>

              {activity.type === "class" && activity.durationMins && (
                <div className="flex items-center text-gray-600 dark:text-gray-400">
                  <Clock className="h-4 w-4 mr-2 shrink-0" />
                  <span>{activity.durationMins} minutes</span>
                </div>
              )}

              {activity.type === "assessment" && activity.score !== null && (
                <div className="flex items-center text-gray-600 dark:text-gray-400">
                  <Award className="h-4 w-4 mr-2 shrink-0" />
                  <span>
                    Score: {activity.score}/{activity.maxScore}
                  </span>
                </div>
              )}
            </div>
          </div>
        </CardContent>

        <CardFooter>
          <Button
            className="w-full"
            variant={status === "submitted" ? "outline" : "default"}
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/activities/${activity.id}`);
            }}
          >
            {ctaText}
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
