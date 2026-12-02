import React, { useMemo, useState } from "react";
import { GitCompare, Layers, Search, Sparkles, Terminal } from "lucide-react";
import type { HostRPCClient } from "../lib/rpc";
import type { HostInfo } from "../types";
import type { HarnessesController } from "../lib/useHarnessesController";
import { HARNESS_LABELS } from "../lib/workspaces";
import { AgentComposer } from "./AgentComposer";
import { formatQuotaShortSummary } from "./QuotaPill";
import { SessionDecisionDock, SessionThread } from "./SessionThread";
import { AgentInbox, type AgentTask } from "./ui/agent-inbox-clean";
import { Avatar } from "./ui/avatar-clean";
import { Badge } from "./ui/badge-clean";
import { Button } from "./ui/button-clean";
import { Card, CardHeader } from "./ui/card-clean";
import { ScrollArea } from "./ui/scroll-area-clean";

interface Props {
  rpc: HostRPCClient | null;
  hostInfo: HostInfo | null;
  controller: HarnessesController;
  queuedPrompt?: { id: number; text: string } | null;
}

const STARTER_PROMPTS = [
  { icon: <Layers size={13} />, label: "Plan before editing", prompt: "/plan Analyze the current repository structure and propose a clear step-by-step plan." },
  { icon: <GitCompare size={13} />, label: "Write → Auto Review", prompt: "/pipeline Inspect recent changes and verify edge cases cleanly." },
  { icon: <Search size={13} />, label: "Grill me on architecture", prompt: "/grill-me Help me align on design trade-offs before implementation." },
  { icon: <Terminal size={13} />, label: "Run tests & summarize", prompt: "Inspect the test suite, run relevant checks, and summarize any issues." },
];

export const HarnessesView: React.FC<Props> = ({ rpc, hostInfo, controller, queuedPrompt }) => {
  const [starterText, setStarterText] = useState<{ id: number; text: string } | null>(null);
  const effectivePrefill = starterText || queuedPrompt || null;

  const {
    probes,
    catalogs,
    quotas,
    runs,
    probesLoading,
    transcriptLoading,
    transcriptHasMore,
    transcriptTotal,
    loadingOlder,
    selectedSession,
    activeRun,
    displayedEvents,
    isActiveRunning,
    harness,
    scope,
    rootId,
    submitting,
    err,
    setScope,
    setRootId,
    changeHarness,
    refreshCatalogs,
    refreshQuotas,
    openSession,
    loadOlderTranscript,
    submitComposerRun,
    triggerReview,
    applyReviewFix,
    dismissReview,
    approveTool,
    cancelRun,
    openRun,
  } = controller;

  const recentInboxTasks: AgentTask[] = useMemo(() => {
    return Object.values(runs)
      .sort((a, b) => b.started_at - a.started_at)
      .slice(0, 6)
      .map((r) => {
        const firstUser = r.events.find((e) => e.kind === "user")?.content;
        const toolCount = r.events.filter((e) => e.kind === "tool_call").length;
        const status: AgentTask["status"] =
          r.status === "waiting_approval"
            ? "waiting"
            : r.status === "error"
              ? "failed"
              : r.status === "completed" || r.status === "cancelled"
                ? "done"
                : "running";
        return {
          id: r.run_id,
          title: firstUser ? firstUser.slice(0, 64) : `${HARNESS_LABELS[r.harness] || r.harness} · ${r.run_id}`,
          description: `${r.scope} · Session #${r.session_id.slice(0, 8)}`,
          agent: HARNESS_LABELS[r.harness] || r.harness,
          status,
          startedAt: r.started_at ? r.started_at * 1000 : undefined,
          tools: toolCount,
        };
      });
  }, [runs]);

  const installedProbes = probes.filter((p) => p.installed);
  const isNewConversation = !selectedSession && !activeRun && displayedEvents.length === 0 && !transcriptLoading;

  if (isNewConversation) {
    return (
      <ScrollArea style={{ flex: 1, height: "100%" }}>
        <div
          style={{
            minHeight: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "36px 24px 48px",
          }}
        >
          <div style={{ maxWidth: 740, width: "100%", margin: "0 auto", display: "flex", flexDirection: "column", gap: 22 }}>
            {/* Calm Assistant Home Header */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: 10 }}>
              <Avatar
                kind="agent"
                size={40}
                seed={harness}
                name={HARNESS_LABELS[harness] || harness}
                working={submitting}
              />
              <div>
                <h1 style={{ margin: 0, fontSize: 22, fontWeight: 620, letterSpacing: "-0.02em", color: "var(--text)" }}>
                  What should we build next?
                </h1>
                <p style={{ margin: "4px 0 0", fontSize: 13, color: "var(--muted)" }}>
                  {hostInfo?.name || "Workstation"} · {HARNESS_LABELS[harness] || harness} · Remote orchestration across WSL &amp; Windows
                </p>
              </div>
            </div>

            {err && (
              <div style={{ display: "flex", justifyContent: "center" }}>
                <Badge tone="danger">{err}</Badge>
              </div>
            )}

            {/* Centered Composer */}
            <div style={{ margin: "0 -24px" }}>
              <AgentComposer
                rpc={rpc}
                catalogs={catalogs}
                probes={probes}
                harness={harness}
                scope={scope}
                rootId={rootId}
                scopes={hostInfo?.scopes || [{ name: "wsl", os: "linux", shell: "/bin/bash", home_dir: "", available: true, display_name: "WSL" }]}
                roots={hostInfo?.roots || []}
                selectedSession={selectedSession}
                isRunning={isActiveRunning}
                submitting={submitting}
                popoverSide="bottom"
                prefillPrompt={effectivePrefill}
                onChangeHarness={changeHarness}
                onChangeScope={setScope}
                onChangeRoot={setRootId}
                onRefreshCatalogs={refreshCatalogs}
                quotas={quotas}
                onRefreshQuotas={() => refreshQuotas(true)}
                onSubmitRun={submitComposerRun}
                onCancelRun={() => {}}
              />
            </div>

            {/* Starter Prompt Chips */}
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 8 }}>
              {STARTER_PROMPTS.map((sp) => (
                <Button
                  key={sp.label}
                  variant="secondary"
                  size="sm"
                  icon={sp.icon}
                  onClick={() => setStarterText({ id: Date.now(), text: sp.prompt })}
                >
                  {sp.label}
                </Button>
              ))}
            </div>

            {/* Compact affectUI Harness Selector Cards */}
            {!probesLoading && installedProbes.length > 0 && (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(185px, 1fr))", gap: 10 }}>
                {installedProbes.map((h) => {
                  const selected = harness === h.id;
                  const cat = catalogs.find((c) => c.harness === h.id);
                  const defLabel =
                    cat?.models.find((m) => m.id === cat.default_model)?.label ||
                    cat?.default_model ||
                    h.scopes.map((s) => s.scope).join(" · ");
                  const qShort = formatQuotaShortSummary(quotas[h.id]);
                  const cardDesc =
                    qShort && qShort !== "Ready"
                      ? defLabel
                        ? `${defLabel} · ${qShort}`
                        : qShort
                      : defLabel;
                  return (
                    <Card
                      key={h.id}
                      interactive
                      selected={selected}
                      style={{ padding: 12 }}
                    >
                      <CardHeader
                        icon={<Avatar kind="agent" size={20} seed={h.id} working={h.running} />}
                        title={
                          <button type="button" onClick={() => changeHarness(h.id)}>
                            {HARNESS_LABELS[h.id] || h.name}
                          </button>
                        }
                        description={cardDesc}
                        action={
                          h.running ? (
                            <Badge tone="info" live>Live</Badge>
                          ) : selected ? (
                            <Sparkles size={13} style={{ color: "var(--accent)" }} />
                          ) : undefined
                        }
                      />
                    </Card>
                  );
                })}
              </div>
            )}

            {/* Recent Background Runs (affectUI AgentInbox) */}
            {recentInboxTasks.length > 0 && (
              <AgentInbox
                title="Recent runs"
                tasks={recentInboxTasks}
                defaultView="list"
                onOpen={(t) => openRun(t.id)}
              />
            )}
          </div>
        </div>
      </ScrollArea>
    );
  }

  return (
    <div style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column", overflow: "hidden" }}>
      <ThreadErrorBoundary
        resetKey={activeRun?.run_id || selectedSession?.id || "home"}
        onRetry={() => {
          if (selectedSession) void openSession(selectedSession);
        }}
      >
        <ScrollArea style={{ flex: 1, minHeight: 0 }}>
          <div style={{ padding: "24px 24px 18px" }}>
            {err && (
              <div style={{ maxWidth: 740, margin: "0 auto 14px" }}>
                <Badge tone="danger">{err}</Badge>
              </div>
            )}

            <SessionThread
              events={displayedEvents}
              loading={transcriptLoading}
              isRunning={isActiveRunning}
              showThinking={true}
              activeRun={activeRun}
              currentHarness={activeRun?.harness || selectedSession?.harness || harness}
              hasTargetSession={Boolean(selectedSession)}
              hasMoreHistory={!activeRun && transcriptHasMore}
              totalEvents={transcriptTotal}
              loadingOlder={loadingOlder}
              onLoadOlder={loadOlderTranscript}
              onApprove={approveTool}
              onTriggerReview={triggerReview}
              onSelectRun={openRun}
            />
          </div>
        </ScrollArea>

        <SessionDecisionDock
          events={displayedEvents}
          activeRun={activeRun}
          currentHarness={activeRun?.harness || selectedSession?.harness || harness}
          onApprove={approveTool}
          onApplyReviewFix={applyReviewFix}
          onDismissReview={dismissReview}
        />
      </ThreadErrorBoundary>

      <AgentComposer
        rpc={rpc}
        catalogs={catalogs}
        probes={probes}
        harness={harness}
        scope={scope}
        rootId={rootId}
        scopes={hostInfo?.scopes || [{ name: "wsl", os: "linux", shell: "/bin/bash", home_dir: "", available: true, display_name: "WSL" }]}
        roots={hostInfo?.roots || []}
        selectedSession={selectedSession}
        isRunning={isActiveRunning}
        submitting={submitting}
        prefillPrompt={effectivePrefill}
        onChangeHarness={changeHarness}
        onChangeScope={setScope}
        onChangeRoot={setRootId}
        onRefreshCatalogs={refreshCatalogs}
        quotas={quotas}
        onRefreshQuotas={() => refreshQuotas(true)}
        onSubmitRun={submitComposerRun}
        onCancelRun={() => activeRun && cancelRun(activeRun.run_id)}
      />
    </div>
  );
};

class ThreadErrorBoundary extends React.Component<
  { resetKey: string; onRetry?: () => void; children: React.ReactNode },
  { error: Error | null }
> {
  state: { error: Error | null } = { error: null };

  static getDerivedStateFromError(error: Error) {
    return { error };
  }

  componentDidUpdate(prevProps: { resetKey: string }) {
    if (prevProps.resetKey !== this.props.resetKey && this.state.error) {
      this.setState({ error: null });
    }
  }

  render() {
    if (this.state.error) {
      return (
        <div style={{ flex: 1, minHeight: 0, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
          <div style={{ maxWidth: 520, width: "100%", display: "flex", flexDirection: "column", alignItems: "center", gap: 12, textAlign: "center" }}>
            <Badge tone="danger">Conversation failed to render: {this.state.error.message || "Unexpected error"}</Badge>
            <Button
              size="sm"
              variant="secondary"
              onClick={() => {
                this.setState({ error: null });
                this.props.onRetry?.();
              }}
            >
              Retry
            </Button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
