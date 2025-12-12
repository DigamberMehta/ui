export function searchActivities(activities, searchTerm) {
  if (!searchTerm.trim()) return activities;

  const term = searchTerm.toLowerCase();
  return activities.filter(
    (activity) =>
      activity.title.toLowerCase().includes(term) ||
      activity.module.toLowerCase().includes(term) ||
      activity.type.toLowerCase().includes(term)
  );
}

export function filterByType(activities, type) {
  if (!type || type === "all") return activities;
  return activities.filter((activity) => activity.type === type);
}

export function filterByStatus(activities, pendingOnly) {
  if (!pendingOnly) return activities;
  return activities.filter(
    (activity) =>
      activity.status === "not-started" ||
      activity.status === "in-progress" ||
      activity.status === "upcoming"
  );
}

export function sortActivities(activities, sortBy) {
  const sorted = [...activities];

  if (sortBy === "dueSoon") {
    return sorted.sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));
  }

  if (sortBy === "latest") {
    return sorted.sort((a, b) => new Date(b.dueDate) - new Date(a.dueDate));
  }

  return sorted;
}

export function getActivityStatus(activity) {
  const now = new Date();
  const dueDate = new Date(activity.dueDate);

  if (activity.status === "submitted") return "submitted";
  if (activity.status === "in-progress") return "in-progress";
  if (dueDate < now && activity.status !== "submitted") return "overdue";
  if (activity.status === "upcoming") return "upcoming";
  if (activity.status === "not-started") return "not-started";

  return activity.status;
}

export function getStatusColor(status) {
  const colors = {
    submitted:
      "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
    "in-progress":
      "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
    "not-started":
      "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300",
    upcoming:
      "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400",
    overdue: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
  };

  return colors[status] || colors["not-started"];
}

export function getActivityCTA(activity) {
  const status = getActivityStatus(activity);

  if (status === "submitted") return "Review";
  if (status === "in-progress") return "Continue";
  if (status === "upcoming" && activity.type === "class") return "Join";
  return "Start";
}

export function formatDueDate(dueDate) {
  const date = new Date(dueDate);
  const now = new Date();
  const diffTime = date - now;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays < 0) return `Overdue by ${Math.abs(diffDays)} days`;
  if (diffDays === 0) return "Due today";
  if (diffDays === 1) return "Due tomorrow";
  if (diffDays <= 7) return `Due in ${diffDays} days`;

  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}
