import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useBreadcrumbs } from "../context/BreadcrumbContext";
import { Card, CardContent, CardHeader, CardTitle, CardAction } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plus, FolderKanban } from "lucide-react";

const sampleProjects = [
  { name: "projects.sampleWebRedesign", status: "projects.statusInProgress", statusVariant: "default" as const, tasks: 8 },
  { name: "projects.sampleMobileApp", status: "projects.statusPlanning", statusVariant: "secondary" as const, tasks: 12 },
  { name: "projects.sampleApiIntegration", status: "projects.statusCompleted", statusVariant: "outline" as const, tasks: 5 },
];

export function Projects() {
  const { t } = useTranslation();
  const { setBreadcrumbs } = useBreadcrumbs();

  useEffect(() => {
    setBreadcrumbs([{ label: t("projects.breadcrumb") }]);
  }, [setBreadcrumbs, t]);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>{t("projects.breadcrumb")}</CardTitle>
          <CardAction>
            <Button size="sm">
              <Plus className="h-4 w-4 mr-1.5" />
              {t("projects.newProject")}
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent>
          <div className="divide-y divide-border">
            {sampleProjects.map((project) => (
              <div
                key={project.name}
                className="flex items-center justify-between py-3 first:pt-0 last:pb-0"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <FolderKanban className="h-4 w-4 text-muted-foreground shrink-0" />
                  <span className="text-sm font-medium truncate">{t(project.name)}</span>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <Badge variant={project.statusVariant}>{t(project.status)}</Badge>
                  <span className="text-xs text-muted-foreground">
                    {t("projects.taskCount", { count: project.tasks })}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
