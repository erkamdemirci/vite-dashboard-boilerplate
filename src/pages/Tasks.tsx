import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useBreadcrumbs } from "../context/BreadcrumbContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import { PageTabBar } from "../components/PageTabBar";

interface SampleTask {
  id: string;
  titleKey: string;
  statusKey: string;
  statusVariant: "default" | "secondary" | "outline";
  dueDate: string;
  done: boolean;
}

const initialTasks: SampleTask[] = [
  { id: "1", titleKey: "tasks.sampleDesignMockups", statusKey: "tasks.statusInProgress", statusVariant: "default", dueDate: "2026-03-25", done: false },
  { id: "2", titleKey: "tasks.sampleWriteTests", statusKey: "tasks.statusToDo", statusVariant: "secondary", dueDate: "2026-03-28", done: false },
  { id: "3", titleKey: "tasks.sampleFixNavBug", statusKey: "tasks.statusInProgress", statusVariant: "default", dueDate: "2026-03-22", done: false },
  { id: "4", titleKey: "tasks.sampleUpdateDocs", statusKey: "tasks.statusDone", statusVariant: "outline", dueDate: "2026-03-18", done: true },
  { id: "5", titleKey: "tasks.sampleReviewPR", statusKey: "tasks.statusToDo", statusVariant: "secondary", dueDate: "2026-03-30", done: false },
];

const tabs = [
  { value: "all", label: "common.all" },
  { value: "todo", label: "tasks.statusToDo" },
  { value: "in_progress", label: "tasks.statusInProgress" },
  { value: "done", label: "tasks.statusDone" },
];

export function Tasks() {
  const { t } = useTranslation();
  const { setBreadcrumbs } = useBreadcrumbs();
  const [activeTab, setActiveTab] = useState("all");
  const [tasks, setTasks] = useState(initialTasks);

  useEffect(() => {
    setBreadcrumbs([{ label: t("tasks.breadcrumb") }]);
  }, [setBreadcrumbs, t]);

  function toggleTask(id: string) {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, done: !task.done } : task)),
    );
  }

  const filteredTasks = tasks.filter((task) => {
    if (activeTab === "all") return true;
    if (activeTab === "todo") return task.statusKey === "tasks.statusToDo";
    if (activeTab === "in_progress") return task.statusKey === "tasks.statusInProgress";
    if (activeTab === "done") return task.statusKey === "tasks.statusDone";
    return true;
  });

  return (
    <div className="space-y-6">
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <PageTabBar
          items={tabs.map((tab) => ({ value: tab.value, label: t(tab.label) }))}
          value={activeTab}
          onValueChange={setActiveTab}
        />

        <TabsContent value={activeTab}>
          <Card>
            <CardHeader>
              <CardTitle>{t("tasks.breadcrumb")}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="divide-y divide-border">
                {filteredTasks.length === 0 ? (
                  <p className="text-sm text-muted-foreground py-4 text-center">
                    {t("tasks.noTasks")}
                  </p>
                ) : (
                  filteredTasks.map((task) => (
                    <div
                      key={task.id}
                      className="flex items-center gap-3 py-3 first:pt-0 last:pb-0"
                    >
                      <Checkbox
                        checked={task.done}
                        onCheckedChange={() => toggleTask(task.id)}
                      />
                      <span
                        className={`flex-1 text-sm ${task.done ? "line-through text-muted-foreground" : ""}`}
                      >
                        {t(task.titleKey)}
                      </span>
                      <Badge variant={task.statusVariant}>{t(task.statusKey)}</Badge>
                      <span className="text-xs text-muted-foreground whitespace-nowrap">
                        {task.dueDate}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
