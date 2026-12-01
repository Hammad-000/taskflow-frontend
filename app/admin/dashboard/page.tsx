
"use client";

import { useEffect, useState } from "react";
import {
  Users,
  FolderKanban,
  CheckSquare,
  CheckCircle2,
  RefreshCw,
  ShieldCheck,
  CalendarDays,
  ArrowUpRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type DashboardStats = {
  totalUsers: number;
  totalProjects: number;
  totalTasks: number;
  completedTasks: number;
  activeProjects: number;
};

type RecentProject = {
  _id: string;
  name: string;
  status: string;
  owner?: {
    _id: string;
    name: string;
    email: string;
  };
  createdAt: string;
};

type DashboardResponse = {
  success: boolean;
  stats: DashboardStats;
  recentProjects: RecentProject[];
  message?: string;
};

const initialStats: DashboardStats = {
  totalUsers: 0,
  totalProjects: 0,
  totalTasks: 0,
  completedTasks: 0,
  activeProjects: 0,
};

export default function AdminDashboardPage() {
  const [stats, setStats] = useState(initialStats);
  const [recentProjects, setRecentProjects] = useState<RecentProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/admin/dashboard`,
        {
          method: "GET",
          credentials: "include",
          cache: "no-store",
        }
      );

      const data: DashboardResponse = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || "Dashboard data load nahi hua.");
      }

      setStats(data.stats);
      setRecentProjects(data.recentProjects || []);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  const statCards = [
    {
      title: "Total Users",
      value: stats.totalUsers,
      icon: Users,
      description: "Registered users",
    },
    {
      title: "Total Projects",
      value: stats.totalProjects,
      icon: FolderKanban,
      description: "All active projects",
    },
    {
      title: "Total Tasks",
      value: stats.totalTasks,
      icon: CheckSquare,
      description: "Tasks across projects",
    },
    {
      title: "Completed Tasks",
      value: stats.completedTasks,
      icon: CheckCircle2,
      description: "Successfully completed",
    },
  ];

  return (
    <div className="flex-1 space-y-6 p-4 pt-6 md:p-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="size-6 text-primary" />
            <h1 className="text-2xl font-bold tracking-tight">
              Admin Dashboard
            </h1>
          </div>

          <p className="mt-1 text-sm text-muted-foreground">
            Manage and monitor your TaskFlow workspace.
          </p>
        </div>

        <Button
          variant="outline"
          onClick={fetchDashboard}
          disabled={loading}
        >
          <RefreshCw
            className={`mr-2 size-4 ${loading ? "animate-spin" : ""}`}
          />
          Refresh
        </Button>
      </div>

      {/* Error */}
      {error && (
        <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-4">
          <p className="text-sm text-destructive">{error}</p>
          <Button
            variant="outline"
            size="sm"
            className="mt-3"
            onClick={fetchDashboard}
          >
            Try Again
          </Button>
        </div>
      )}

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((item) => {
          const Icon = item.icon;

          return (
            <Card key={item.title}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {item.title}
                </CardTitle>

                <Icon className="size-5 text-muted-foreground" />
              </CardHeader>

              <CardContent>
                <div className="text-2xl font-bold">
                  {loading ? "..." : item.value}
                </div>

                <p className="mt-1 text-xs text-muted-foreground">
                  {item.description}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Active Projects */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Active Projects</span>
            <FolderKanban className="size-5 text-muted-foreground" />
          </CardTitle>
        </CardHeader>

        <CardContent>
          <p className="text-3xl font-bold">
            {loading ? "..." : stats.activeProjects}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Currently active projects in workspace
          </p>
        </CardContent>
      </Card>

      {/* Recent Projects */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FolderKanban className="size-5" />
            Recent Projects
          </CardTitle>
        </CardHeader>

        <CardContent>
          {loading ? (
            <div className="py-8 text-center text-sm text-muted-foreground">
              Loading projects...
            </div>
          ) : recentProjects.length === 0 ? (
            <div className="py-8 text-center text-sm text-muted-foreground">
              No projects found.
            </div>
          ) : (
            <div className="space-y-4">
              {recentProjects.map((project) => (
                <div
                  key={project._id}
                  className="flex flex-col gap-3 rounded-lg border p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0 space-y-1">
                    <h3 className="truncate font-semibold">
                      {project.name}
                    </h3>

                    <p className="text-sm text-muted-foreground">
                      Owner: {project.owner?.name || "Unknown"}
                    </p>

                    <p className="flex items-center gap-1 text-xs text-muted-foreground">
                      <CalendarDays className="size-3" />
                      {new Date(project.createdAt).toLocaleDateString()}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium capitalize text-primary">
                      {project.status.replace("_", " ")}
                    </span>

                    <ArrowUpRight className="size-4 text-muted-foreground" />
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
