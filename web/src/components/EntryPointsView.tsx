import React from "react";
import { Webhook } from "lucide-react";

export const EntryPointsView: React.FC = () => {
  return (
    <div className="page-scroll">
      <div className="page-container">
        <div className="card" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 650, fontSize: 15 }}>
            <Webhook size={17} style={{ color: "var(--accent)" }} />
            Entry Points &amp; Feishu Console
          </div>
          <div style={{ fontSize: 13, color: "var(--text-2)" }}>
            Schema-driven Entry Points (`Kind + Sink`: Feishu Card 2.0 WebSocket/Webhook, Generic Webhook, Telegram, Slack)
            will activate here in Phase 3.
          </div>
        </div>
      </div>
    </div>
  );
};
