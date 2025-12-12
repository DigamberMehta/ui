import { useState, useMemo } from "react";
import { activities as mockActivities } from "@/data/activities";
import ActivityList from "@/components/ActivityList";
import Filters from "@/components/Filters";
import {
  searchActivities,
  filterByType,
  filterByStatus,
  sortActivities,
} from "@/utils/activityUtils";

export default function Activities() {
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [pendingOnly, setPendingOnly] = useState(false);
  const [sortBy, setSortBy] = useState("dueSoon");

  const filteredActivities = useMemo(() => {
    let result = mockActivities;
    result = searchActivities(result, searchTerm);
    result = filterByType(result, typeFilter);
    result = filterByStatus(result, pendingOnly);
    result = sortActivities(result, sortBy);
    return result;
  }, [searchTerm, typeFilter, pendingOnly, sortBy]);

  return (
    <div>
      <Filters
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        typeFilter={typeFilter}
        setTypeFilter={setTypeFilter}
        pendingOnly={pendingOnly}
        setPendingOnly={setPendingOnly}
        sortBy={sortBy}
        setSortBy={setSortBy}
      />

      <ActivityList activities={filteredActivities} />
    </div>
  );
}
