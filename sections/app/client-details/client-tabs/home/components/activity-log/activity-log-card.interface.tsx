export interface ActivityLog {
  id: string;
  created: string;
  logName: string;
  activity: string;
  ipAddress: string | null;
  ipCountry: string | null;
  user: string;
}

export interface ActivityLogCardProps {
  activityLogs?: ActivityLog[];
  onViewAllClick?: () => void;
  isLoading?: boolean;
}

