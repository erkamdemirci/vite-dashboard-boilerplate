import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useBreadcrumbs } from "../context/BreadcrumbContext";
import { useTheme } from "../context/ThemeContext";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import { PageTabBar } from "../components/PageTabBar";
import { Sun, Moon } from "lucide-react";

const settingsTabs = [
  { value: "general", label: "settings.general" },
  { value: "appearance", label: "settings.appearance" },
  { value: "notifications", label: "settings.notifications" },
];

const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "tr", label: "Türkçe" },
];

export function Settings() {
  const { t, i18n } = useTranslation();
  const { setBreadcrumbs } = useBreadcrumbs();
  const { theme, setTheme } = useTheme();
  const [activeTab, setActiveTab] = useState("general");

  useEffect(() => {
    setBreadcrumbs([{ label: t("settings.breadcrumb") }]);
  }, [setBreadcrumbs, t]);

  return (
    <div className="space-y-6">
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <PageTabBar
          items={settingsTabs.map((tab) => ({ value: tab.value, label: t(tab.label) }))}
          value={activeTab}
          onValueChange={setActiveTab}
        />

        {/* General tab */}
        <TabsContent value="general">
          <Card>
            <CardHeader>
              <CardTitle>{t("settings.general")}</CardTitle>
              <CardDescription>{t("settings.generalDesc")}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="app-name">{t("settings.appName")}</Label>
                <Input id="app-name" defaultValue="My App" placeholder={t("settings.appNamePlaceholder")} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="app-desc">{t("settings.descriptionLabel")}</Label>
                <Textarea
                  id="app-desc"
                  defaultValue=""
                  placeholder={t("settings.descriptionPlaceholder")}
                  rows={3}
                />
              </div>
              <Button>{t("common.saveChanges")}</Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Appearance tab */}
        <TabsContent value="appearance">
          <Card>
            <CardHeader>
              <CardTitle>{t("settings.appearance")}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Theme */}
              <div className="space-y-3">
                <Label>{t("settings.theme")}</Label>
                <div className="flex gap-2">
                  <Button
                    variant={theme === "light" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setTheme("light")}
                  >
                    <Sun className="h-4 w-4 mr-1.5" />
                    {t("settings.themeLight")}
                  </Button>
                  <Button
                    variant={theme === "dark" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setTheme("dark")}
                  >
                    <Moon className="h-4 w-4 mr-1.5" />
                    {t("settings.themeDark")}
                  </Button>
                </div>
              </div>

              {/* Language */}
              <div className="space-y-3">
                <Label>{t("settings.language")}</Label>
                <div className="flex gap-2">
                  {LANGUAGES.map((lang) => (
                    <Button
                      key={lang.code}
                      variant={i18n.language?.startsWith(lang.code) ? "default" : "outline"}
                      size="sm"
                      onClick={() => i18n.changeLanguage(lang.code)}
                    >
                      {lang.label}
                    </Button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notifications tab */}
        <TabsContent value="notifications">
          <Card>
            <CardHeader>
              <CardTitle>{t("settings.notifications")}</CardTitle>
              <CardDescription>{t("settings.notificationsDesc")}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <Checkbox id="email-notif" defaultChecked />
                <Label htmlFor="email-notif" className="font-normal">
                  {t("settings.emailNotifications")}
                </Label>
              </div>
              <div className="flex items-center gap-3">
                <Checkbox id="push-notif" defaultChecked />
                <Label htmlFor="push-notif" className="font-normal">
                  {t("settings.pushNotifications")}
                </Label>
              </div>
              <div className="flex items-center gap-3">
                <Checkbox id="marketing-notif" />
                <Label htmlFor="marketing-notif" className="font-normal">
                  {t("settings.marketingEmails")}
                </Label>
              </div>
              <Button>{t("common.saveChanges")}</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
