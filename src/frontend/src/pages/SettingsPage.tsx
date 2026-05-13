import { Layout } from "@/components/layout/Layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { useAuth } from "@/hooks/use-auth";
import {
  useClearOpenAIApiKey,
  useIsOpenAIConfigured,
  useMySettings,
  useSaveMySettings,
  useSetOpenAIApiKey,
} from "@/hooks/useQueries";
import {
  AlertTriangle,
  CheckCircle2,
  KeyRound,
  Loader2,
  Lock,
  LogIn,
  LogOut,
  Settings2,
  ShieldCheck,
  User,
  XCircle,
} from "lucide-react";
import { useEffect, useState } from "react";

export default function SettingsPage() {
  const { isLoggedIn, isLoggingIn, principal, login, logout } = useAuth();
  const { data: settings, isLoading: settingsLoading } = useMySettings();
  const saveSettings = useSaveMySettings();
  const { data: openAIConfigured } = useIsOpenAIConfigured();
  const setOpenAIKey = useSetOpenAIApiKey();
  const clearOpenAIKey = useClearOpenAIApiKey();

  const [autoSummary, setAutoSummary] = useState(false);
  const [apiKey, setApiKey] = useState("");
  const [settingsSaved, setSettingsSaved] = useState(false);

  useEffect(() => {
    if (settings) setAutoSummary(settings.autoGenerateSummary);
  }, [settings]);

  const handleSaveSettings = async () => {
    await saveSettings.mutateAsync({ autoGenerateSummary: autoSummary });
    setSettingsSaved(true);
    setTimeout(() => setSettingsSaved(false), 3000);
  };

  const handleSetAPIKey = async () => {
    if (!apiKey.trim()) return;
    await setOpenAIKey.mutateAsync(apiKey.trim());
    setApiKey("");
  };

  const shortPrincipal = principal
    ? `${principal.slice(0, 8)}…${principal.slice(-6)}`
    : null;

  return (
    <Layout>
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10 w-full space-y-6">
        {/* Page header */}
        <div>
          <h1 className="font-display text-3xl font-bold text-foreground">
            Settings
          </h1>
          <p className="mt-2 font-body text-muted-foreground">
            Manage your account, API integrations, and analysis preferences.
          </p>
        </div>

        {/* Account Section */}
        <Card
          className="border-border bg-card"
          data-ocid="settings.account_card"
        >
          <CardHeader>
            <CardTitle className="font-display text-base flex items-center gap-2">
              <User className="h-4 w-4 text-primary" />
              Account
            </CardTitle>
            <CardDescription className="font-body">
              Manage your session and identity.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <div className="space-y-1">
                {isLoggedIn ? (
                  <>
                    <div className="flex items-center gap-2">
                      <Badge
                        variant="outline"
                        className="gap-1.5 font-body border-border"
                        data-ocid="settings.account_status_badge"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-accent" />
                        Signed in via Internet Identity
                      </Badge>
                    </div>
                    {shortPrincipal && (
                      <p className="text-xs font-mono text-muted-foreground pl-0.5">
                        Principal: {shortPrincipal}
                      </p>
                    )}
                    <p className="text-xs font-body text-muted-foreground pt-1">
                      Your screenings and preferences are saved to your account.
                    </p>
                  </>
                ) : (
                  <>
                    <Badge
                      variant="outline"
                      className="font-body text-xs text-muted-foreground border-dashed"
                      data-ocid="settings.account_guest_badge"
                    >
                      Guest mode
                    </Badge>
                    <p className="text-xs font-body text-muted-foreground pt-1">
                      No data is saved between sessions in guest mode.
                    </p>
                  </>
                )}
              </div>
              <div>
                {isLoggedIn ? (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={logout}
                    className="gap-1.5 font-body"
                    data-ocid="settings.logout_button"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    Sign out
                  </Button>
                ) : (
                  <Button
                    size="sm"
                    onClick={login}
                    disabled={isLoggingIn}
                    className="gap-1.5 font-body"
                    data-ocid="settings.login_button"
                  >
                    {isLoggingIn ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <LogIn className="h-3.5 w-3.5" />
                    )}
                    Sign in
                  </Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        <Separator />

        {/* AI Summary Settings */}
        <Card className="border-border bg-card" data-ocid="settings.ai_card">
          <CardHeader>
            <CardTitle className="font-display text-base flex items-center gap-2">
              <Settings2 className="h-4 w-4 text-primary" />
              AI Summary Preferences
            </CardTitle>
            <CardDescription className="font-body">
              Configure how AI-generated plain-language summaries behave after
              each screening.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {!isLoggedIn ? (
              <p className="text-sm font-body text-muted-foreground italic">
                Sign in to save your preferences across sessions.
              </p>
            ) : settingsLoading ? (
              <div
                className="flex items-center gap-2 text-sm text-muted-foreground"
                data-ocid="settings.loading_state"
              >
                <Loader2 className="h-4 w-4 animate-spin" />
                Loading settings…
              </div>
            ) : (
              <>
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <Label
                      htmlFor="auto-summary"
                      className="font-body font-medium text-foreground cursor-pointer"
                    >
                      Auto-generate summary after screening
                    </Label>
                    <p className="text-xs font-body text-muted-foreground leading-relaxed">
                      When enabled, OcuScreen+ will automatically request an
                      AI-written plain-language interpretation immediately after
                      each screening completes — no manual button press needed.
                      Requires a configured OpenAI API key.
                    </p>
                  </div>
                  <Switch
                    id="auto-summary"
                    checked={autoSummary}
                    onCheckedChange={setAutoSummary}
                    aria-label="Auto-generate summary toggle"
                    data-ocid="settings.auto_summary_switch"
                    className="shrink-0 mt-0.5"
                  />
                </div>
                <div className="flex items-center gap-2 pt-1">
                  <Button
                    size="sm"
                    onClick={handleSaveSettings}
                    disabled={saveSettings.isPending}
                    className="gap-1.5 font-body"
                    data-ocid="settings.save_button"
                  >
                    {saveSettings.isPending ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : settingsSaved ? (
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    ) : null}
                    {settingsSaved ? "Saved" : "Save Preferences"}
                  </Button>
                  {settingsSaved && (
                    <Badge
                      variant="outline"
                      className="text-xs font-body border-accent/40 text-accent"
                      data-ocid="settings.success_state"
                    >
                      Changes saved
                    </Badge>
                  )}
                </div>
              </>
            )}
          </CardContent>
        </Card>

        <Separator />

        {/* OpenAI API Key */}
        <Card
          className="border-border bg-card"
          data-ocid="settings.openai_card"
        >
          <CardHeader>
            <CardTitle className="font-display text-base flex items-center gap-2">
              <KeyRound className="h-4 w-4 text-primary" />
              OpenAI API Key
            </CardTitle>
            <CardDescription className="font-body">
              Required for AI-generated plain-language summaries. Your key is
              stored per-user on the backend and is never shared.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {!isLoggedIn ? (
              <p className="text-sm font-body text-muted-foreground italic">
                Sign in to configure your OpenAI API key.
              </p>
            ) : (
              <>
                <div className="flex items-center gap-2 flex-wrap">
                  {openAIConfigured ? (
                    <>
                      <Badge
                        variant="outline"
                        className="gap-1.5 font-body border-border"
                        data-ocid="settings.openai_configured_badge"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-accent" />
                        API Key Configured
                      </Badge>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => clearOpenAIKey.mutate()}
                        disabled={clearOpenAIKey.isPending}
                        className="gap-1.5 font-body text-muted-foreground hover:text-destructive"
                        data-ocid="settings.clear_api_key_button"
                      >
                        {clearOpenAIKey.isPending ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                          <XCircle className="h-3.5 w-3.5" />
                        )}
                        Remove Key
                      </Button>
                    </>
                  ) : (
                    <Badge
                      variant="outline"
                      className="font-body text-xs text-muted-foreground border-dashed"
                      data-ocid="settings.openai_not_configured_badge"
                    >
                      Not configured
                    </Badge>
                  )}
                </div>
                {!openAIConfigured && (
                  <div className="space-y-2">
                    <Label htmlFor="api-key-input" className="sr-only">
                      OpenAI API Key
                    </Label>
                    <div className="flex gap-2">
                      <Input
                        id="api-key-input"
                        type="password"
                        placeholder="sk-…"
                        value={apiKey}
                        onChange={(e) => setApiKey(e.target.value)}
                        onKeyDown={(e) =>
                          e.key === "Enter" && handleSetAPIKey()
                        }
                        className="font-mono text-sm"
                        autoComplete="off"
                        data-ocid="settings.api_key_input"
                      />
                      <Button
                        type="button"
                        onClick={handleSetAPIKey}
                        disabled={!apiKey.trim() || setOpenAIKey.isPending}
                        className="shrink-0 font-body"
                        data-ocid="settings.set_api_key_button"
                      >
                        {setOpenAIKey.isPending ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          "Save Key"
                        )}
                      </Button>
                    </div>
                    <p className="text-xs font-body text-muted-foreground">
                      Your key is encrypted and stored only for your account. It
                      is never logged or shared.
                    </p>
                  </div>
                )}
              </>
            )}
          </CardContent>
        </Card>

        <Separator />

        {/* Privacy & Data Section */}
        <Card
          className="border-border bg-card"
          data-ocid="settings.privacy_card"
        >
          <CardHeader>
            <CardTitle className="font-display text-base flex items-center gap-2">
              <Lock className="h-4 w-4 text-primary" />
              Privacy &amp; Data
            </CardTitle>
            <CardDescription className="font-body">
              How OcuScreen+ handles your data.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-start gap-3">
              <ShieldCheck className="h-4 w-4 text-muted-foreground shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="text-sm font-body font-medium text-foreground">
                  Guest mode — no data retained
                </p>
                <p className="text-xs font-body text-muted-foreground leading-relaxed">
                  When using OcuScreen+ without signing in, no images, results,
                  or session data are stored anywhere. Your screening is fully
                  ephemeral — once you close the tab, nothing is saved.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <User className="h-4 w-4 text-muted-foreground shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="text-sm font-body font-medium text-foreground">
                  Signed-in accounts — screening history saved
                </p>
                <p className="text-xs font-body text-muted-foreground leading-relaxed">
                  When you sign in via Internet Identity, your screening history
                  (image references and analysis results) is stored in your
                  personal canister storage. Only you can access it.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <KeyRound className="h-4 w-4 text-muted-foreground shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="text-sm font-body font-medium text-foreground">
                  OpenAI API key — stored per-user, never shared
                </p>
                <p className="text-xs font-body text-muted-foreground leading-relaxed">
                  Your OpenAI key is stored exclusively within your user account
                  on the Internet Computer. It is isolated from all other users
                  and is never transmitted or logged in plaintext.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Medical Disclaimer */}
        <Card
          className="border-border bg-muted/40"
          data-ocid="settings.disclaimer_card"
        >
          <CardContent className="pt-6">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-4 w-4 text-muted-foreground shrink-0 mt-0.5" />
              <div className="space-y-2">
                <p className="text-sm font-body font-semibold text-foreground">
                  Medical Disclaimer
                </p>
                <p className="text-xs font-body text-muted-foreground leading-relaxed">
                  OcuScreen+ is a prototype research tool and is{" "}
                  <strong>not a medical device or diagnostic system</strong>.
                  Results are for awareness and research purposes only and
                  should not be used to make clinical decisions. Always consult
                  a qualified healthcare professional for any health concerns.
                </p>
                <p
                  className="text-xs font-body text-muted-foreground italic"
                  data-ocid="settings.disclaimer_link"
                >
                  For full details, consult a qualified healthcare professional.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
