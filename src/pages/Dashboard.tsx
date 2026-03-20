import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useBreadcrumbs } from "../context/BreadcrumbContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, DollarSign, Activity, TrendingUp } from "lucide-react";

const metrics = [
  {
    titleKey: "dashboard.totalUsers",
    value: "2,847",
    subtitleKey: "dashboard.totalUsersSub",
    icon: Users,
  },
  {
    titleKey: "dashboard.revenue",
    value: "$45,231",
    subtitleKey: "dashboard.revenueSub",
    icon: DollarSign,
  },
  {
    titleKey: "dashboard.activeSessions",
    value: "1,429",
    subtitleKey: "dashboard.activeSessionsSub",
    icon: Activity,
  },
  {
    titleKey: "dashboard.conversionRate",
    value: "3.6%",
    subtitleKey: "dashboard.conversionRateSub",
    icon: TrendingUp,
  },
];

const recentActivity = [
  { initials: "JD", name: "John Doe", action: "dashboard.activityCreatedAccount", time: "dashboard.time2mAgo" },
  { initials: "AS", name: "Alice Smith", action: "dashboard.activityCompletedPurchase", time: "dashboard.time5mAgo" },
  { initials: "BW", name: "Bob Wilson", action: "dashboard.activityUpdatedProfile", time: "dashboard.time12mAgo" },
  { initials: "CL", name: "Carol Lee", action: "dashboard.activityUploadedDocument", time: "dashboard.time30mAgo" },
  { initials: "DK", name: "David Kim", action: "dashboard.activitySubmittedReport", time: "dashboard.time1hAgo" },
];

export function Dashboard() {
  const { t } = useTranslation();
  const { setBreadcrumbs } = useBreadcrumbs();

  useEffect(() => {
    setBreadcrumbs([{ label: t("sidebar.dashboard") }]);
  }, [setBreadcrumbs, t]);

  return (
    <div className="space-y-6">
      {/* Metric cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((m) => (
          <Card key={m.titleKey}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {t(m.titleKey)}
              </CardTitle>
              <m.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{m.value}</div>
              <p className="text-xs text-muted-foreground mt-1">{t(m.subtitleKey)}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-7 gap-4">
        {/* Overview chart placeholder */}
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle>{t("dashboard.overview")}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center h-64 rounded-md border border-dashed border-border bg-muted/20">
              <p className="text-sm text-muted-foreground">
                {t("dashboard.chartPlaceholder")}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>{t("dashboard.recentActivity")}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((item) => (
                <div key={item.initials} className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-medium text-muted-foreground">
                    {item.initials}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium leading-none">{item.name}</p>
                    <p className="text-xs text-muted-foreground mt-1">{t(item.action)}</p>
                  </div>
                  <span className="text-xs text-muted-foreground whitespace-nowrap">
                    {t(item.time)}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
