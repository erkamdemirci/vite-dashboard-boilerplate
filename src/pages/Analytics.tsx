import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useBreadcrumbs } from "../context/BreadcrumbContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart3, PieChart, TrendingUp, LineChart } from "lucide-react";

const chartCards = [
  { titleKey: "analytics.pageViews", icon: BarChart3 },
  { titleKey: "analytics.userDemographics", icon: PieChart },
  { titleKey: "analytics.revenueOverTime", icon: TrendingUp },
  { titleKey: "analytics.conversionFunnel", icon: LineChart },
];

export function Analytics() {
  const { t } = useTranslation();
  const { setBreadcrumbs } = useBreadcrumbs();

  useEffect(() => {
    setBreadcrumbs([{ label: t("analytics.breadcrumb") }]);
  }, [setBreadcrumbs, t]);

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-2 gap-4">
        {chartCards.map((card) => (
          <Card key={card.titleKey}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">{t(card.titleKey)}</CardTitle>
              <card.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-center h-48 rounded-md border border-dashed border-border bg-muted/20">
                <p className="text-sm text-muted-foreground">
                  {t("dashboard.chartPlaceholder")}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
