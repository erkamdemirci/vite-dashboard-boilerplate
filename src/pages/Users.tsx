import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useBreadcrumbs } from "../context/BreadcrumbContext";
import { Card, CardContent, CardHeader, CardTitle, CardAction } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Plus } from "lucide-react";

const sampleUsers = [
  { initials: "JD", nameKey: "users.sampleJohnDoe", email: "john@example.com", roleKey: "users.roleAdmin", roleVariant: "default" as const },
  { initials: "AS", nameKey: "users.sampleAliceSmith", email: "alice@example.com", roleKey: "users.roleMember", roleVariant: "secondary" as const },
  { initials: "BW", nameKey: "users.sampleBobWilson", email: "bob@example.com", roleKey: "users.roleViewer", roleVariant: "outline" as const },
];

export function Users() {
  const { t } = useTranslation();
  const { setBreadcrumbs } = useBreadcrumbs();

  useEffect(() => {
    setBreadcrumbs([{ label: t("users.breadcrumb") }]);
  }, [setBreadcrumbs, t]);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>{t("users.breadcrumb")}</CardTitle>
          <CardAction>
            <Button size="sm">
              <Plus className="h-4 w-4 mr-1.5" />
              {t("users.inviteUser")}
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent>
          <div className="divide-y divide-border">
            {sampleUsers.map((user) => (
              <div
                key={user.email}
                className="flex items-center gap-3 py-3 first:pt-0 last:pb-0"
              >
                <Avatar>
                  <AvatarFallback>{user.initials}</AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium leading-none">{t(user.nameKey)}</p>
                  <p className="text-xs text-muted-foreground mt-1">{user.email}</p>
                </div>
                <Badge variant={user.roleVariant}>{t(user.roleKey)}</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
