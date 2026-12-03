import { Cpu } from "lucide-react";

interface ArchitectureDiagramProps {
  slug: string;
}

interface NodeBoxProps {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  subtitle: string;
  accent?: boolean;
  dashed?: boolean;
}

function NodeBox({ x, y, w, h, title, subtitle, accent = false, dashed = false }: NodeBoxProps) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={8}
        fill={accent ? "rgba(229, 62, 62, 0.10)" : "#111111"}
        stroke={accent ? "rgba(229, 62, 62, 0.75)" : "rgba(255, 255, 255, 0.14)"}
        strokeWidth={accent ? 1.5 : 1}
        strokeDasharray={dashed ? "4 3" : undefined}
      />
      {accent && (
        <rect
          x={x}
          y={y + 8}
          width={3}
          height={h - 16}
          rx={1.5}
          fill="#E53E3E"
        />
      )}
      <text
        x={x + w / 2}
        y={y + h / 2 - 5}
        textAnchor="middle"
        fill={accent ? "#FFFFFF" : "rgba(255, 255, 255, 0.92)"}
        fontSize="12"
        fontWeight="700"
        fontFamily="var(--font-jetbrains-mono), monospace"
      >
        {title}
      </text>
      <text
        x={x + w / 2}
        y={y + h / 2 + 12}
        textAnchor="middle"
        fill={accent ? "rgba(229, 62, 62, 0.95)" : "rgba(255, 255, 255, 0.45)"}
        fontSize="10"
        fontFamily="var(--font-jetbrains-mono), monospace"
      >
        {subtitle}
      </text>
    </g>
  );
}

interface EdgeProps {
  d: string;
  accent?: boolean;
  label?: string;
  lx?: number;
  ly?: number;
}

function Edge({ d, accent = false, label, lx, ly }: EdgeProps) {
  return (
    <g>
      <path
        d={d}
        fill="none"
        stroke={accent ? "#E53E3E" : "rgba(255, 255, 255, 0.28)"}
        strokeWidth={accent ? 1.8 : 1.25}
        markerEnd={accent ? "url(#arrow-accent)" : "url(#arrow-muted)"}
      />
      {label && lx !== undefined && ly !== undefined && (
        <text
          x={lx}
          y={ly}
          textAnchor="middle"
          fill={accent ? "#E53E3E" : "rgba(255, 255, 255, 0.42)"}
          fontSize="9"
          fontFamily="var(--font-jetbrains-mono), monospace"
        >
          {label}
        </text>
      )}
    </g>
  );
}

function StudySyncBlueprint() {
  return (
    <svg viewBox="0 0 880 310" className="w-full h-auto" role="img" aria-label="StudySync system architecture diagram">
      <DiagramDefs />
      <Edge d="M 190 155 L 250 65" accent label="CRDT Ops" lx={206} ly={98} />
      <Edge d="M 190 155 L 250 155" accent label="WS <50ms" lx={220} ly={145} />
      <Edge d="M 190 155 L 250 245" label="RTP Media" lx={206} ly={222} />

      <Edge d="M 465 65 L 540 95" accent />
      <Edge d="M 465 155 L 540 155" accent label="Pub/Sub" lx={502} ly={145} />
      <Edge d="M 465 245 L 540 245" label="O(n) SFU" lx={502} ly={235} />

      <Edge d="M 710 115 L 745 115" />

      <NodeBox x={20} y={115} w={170} h={80} title="Study Clients (100/rm)" subtitle="TipTap + AES-GCM E2EE" accent />

      <NodeBox x={255} y={30} w={210} h={70} title="Yjs CRDT Pipeline" subtitle="Conflict-Free Doc Sync" accent />
      <NodeBox x={255} y={120} w={210} h={70} title="Presence & Timer WS" subtitle="Zustand 5-Slice (-35% renders)" accent />
      <NodeBox x={255} y={210} w={210} h={70} title="LiveKit WebRTC SFU" subtitle="Sub-150ms P99 Video/Audio" />

      <NodeBox x={545} y={60} w={165} h={65} title="Binary Update Log" subtitle="Ciphertext-Only Store" />
      <NodeBox x={545} y={135} w={165} h={55} title="Redis Pub/Sub" subtitle="Cross-Instance Sync" accent />
      <NodeBox x={545} y={215} w={165} h={60} title="Edge Media Nodes" subtitle="Linear Bandwidth Scale" />

      <NodeBox x={750} y={85} w={110} h={60} title="OpenTelemetry" subtitle="P99 Traces" dashed />
    </svg>
  );
}

function NexuraBlueprint() {
  return (
    <svg viewBox="0 0 880 320" className="w-full h-auto" role="img" aria-label="Nexura Solutions system architecture diagram">
      <DiagramDefs />
      <Edge d="M 185 160 L 235 160" accent label="JWT / SSO" lx={210} ly={148} />

      <Edge d="M 425 160 L 490 65" accent label="Tenant Ctx" lx={448} ly={96} />
      <Edge d="M 425 160 L 490 160" label="Tenant Rooms" lx={457} ly={149} />
      <Edge d="M 425 160 L 490 255" accent label="Async Jobs" lx={448} ly={226} />

      <Edge d="M 675 65 L 720 65" />
      <Edge d="M 675 255 L 720 190" accent />
      <Edge d="M 675 255 L 720 265" accent />

      <NodeBox x={20} y={120} w={165} h={80} title="Enterprise Clients" subtitle="SSO · Argon2id · RBAC" />
      <NodeBox x={240} y={115} w={185} h={90} title="NestJS API Gateway" subtitle="Bitmask AuthGuard + Redis Limit" accent />

      <NodeBox x={495} y={30} w={180} h={70} title="PostgreSQL + RLS" subtitle="DB-Enforced Multi-Tenancy" accent />
      <NodeBox x={495} y={125} w={180} h={70} title="Socket.io Cluster" subtitle="Isolated Live Dashboards" />
      <NodeBox x={495} y={220} w={180} h={70} title="BullMQ + Redis" subtitle="99% Retry + Backoff Workers" accent />

      <NodeBox x={725} y={35} w={135} h={60} title="Prometheus" subtitle="/metrics Telemetry" dashed />
      <NodeBox x={725} y={150} w={135} h={60} title="Stripe Webhooks" subtitle="Idempotent Billing" />
      <NodeBox x={725} y={230} w={135} h={60} title="Google Sheets & S3" subtitle="2-Way Sync · CSV" />
    </svg>
  );
}

function AdAstraBlueprint() {
  return (
    <svg viewBox="0 0 880 300" className="w-full h-auto" role="img" aria-label="Ad-Astra offline-first AI triage architecture diagram">
      <DiagramDefs />
      <Edge d="M 205 150 L 265 150" accent label="Binary Blobs" lx={235} ly={138} />
      <Edge d="M 465 150 L 525 150" accent label="Auto-Replay" lx={495} ly={138} />
      <Edge d="M 675 150 L 725 90" accent label="Vision+Text" lx={695} ly={106} />
      <Edge d="M 675 150 L 725 210" label="Records" lx={698} ly={196} />

      <NodeBox x={20} y={105} w={185} h={90} title="Offline-First PWA" subtitle="9 Languages · -60% RAM Blobs" accent />
      <NodeBox x={270} y={105} w={195} h={90} title="Service Worker Queue" subtitle="Background Sync · 100% Delivery" accent />
      <NodeBox x={530} y={115} w={145} h={70} title="Express API" subtitle="Node.js Triage Core" />

      <NodeBox x={730} y={45} w={130} h={75} title="Gemini 2.0 VLM" subtitle="Multi-Modal Inference" accent />
      <NodeBox x={730} y={175} w={130} h={75} title="MongoDB" subtitle="Variable Clinical Docs" />

      <NodeBox x={270} y={230} w={195} h={46} title="Future: On-Device LLaVA" subtitle="WebGPU Local Inference" dashed />
    </svg>
  );
}

function KeystraBlueprint() {
  return (
    <svg viewBox="0 0 880 300" className="w-full h-auto" role="img" aria-label="Keystra zero-latency typing engine architecture diagram">
      <DiagramDefs />
      <Edge d="M 165 100 L 220 100" accent label="Keydown" lx={192} ly={88} />
      <Edge d="M 425 100 L 485 100" accent label="Test End" lx={455} ly={88} />
      <Edge d="M 650 100 L 705 100" accent label="Async Enqueue" lx={677} ly={88} />
      <Edge d="M 780 140 L 780 190" accent label="0% Timeouts" lx={822} ly={168} />
      <Edge d="M 700 230 L 480 230" label="RSC Edge Read (0.8s LCP)" lx={590} ly={220} />

      <NodeBox x={20} y={62} w={145} h={76} title="Keyboard Input" subtitle="80+ WPM Events" />
      <NodeBox x={225} y={55} w={200} h={90} title="Direct DOM Ref Path" subtitle="<5ms · Zero React Re-Renders" accent />
      <NodeBox x={490} y={62} w={160} h={76} title="Zustand Store" subtitle="Deferred Final Sync" />
      <NodeBox x={710} y={62} w={150} h={76} title="Upstash QStash" subtitle="Fire-and-Forget Queue" accent />

      <NodeBox x={710} y={195} w={150} h={70} title="PostgreSQL" subtitle="Eventual Persistence" />
      <NodeBox x={225} y={195} w={250} h={70} title="Next.js 14 Edge Leaderboard" subtitle="Server Components · No Client Waterfall" />
    </svg>
  );
}

function PromptKitBlueprint() {
  return (
    <svg viewBox="0 0 880 300" className="w-full h-auto" role="img" aria-label="PromptKit LLM benchmark suite architecture diagram">
      <DiagramDefs />
      <Edge d="M 185 150 L 235 150" accent label="15+ Prompts" lx={210} ly={138} />
      <Edge d="M 415 150 L 470 150" accent label="Concurrency=3" lx={442} ly={138} />
      <Edge d="M 650 150 L 705 90" accent />
      <Edge d="M 650 150 L 705 210" accent />
      <Edge d="M 780 120 L 780 145" />
      <Edge d="M 780 175 L 780 155" />

      <NodeBox x={20} y={110} w={165} h={80} title="Prompt Matrix" subtitle="Zero/Few-Shot · CoT · ToT" />
      <NodeBox x={240} y={110} w={175} h={80} title="p-limit(3) Runner" subtitle="Controlled Fan-Out" accent />
      <NodeBox x={475} y={105} w={175} h={90} title="Exp. Backoff + Jitter" subtitle="98% Rate-Limit Stability" accent />

      <NodeBox x={710} y={40} w={150} h={75} title="OpenAI GPT-4o" subtitle="+4% CoT Baseline" />
      <NodeBox x={710} y={185} w={150} h={75} title="Google Gemini" subtitle="+38% CoT Relevance" accent />

      <NodeBox x={240} y={225} w={410} h={50} title="Rubric Evaluation → Versioned JSON Output" subtitle="50 Standardized Cases · Diff-able Research Artifacts" dashed />
    </svg>
  );
}

function DiagramDefs() {
  return (
    <defs>
      <marker id="arrow-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#E53E3E" />
      </marker>
      <marker id="arrow-muted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="rgba(255, 255, 255, 0.35)" />
      </marker>
    </defs>
  );
}

const BLUEPRINTS: Record<string, () => React.ReactNode> = {
  studysync: () => <StudySyncBlueprint />,
  "nexura-solutions": () => <NexuraBlueprint />,
  "ad-astra": () => <AdAstraBlueprint />,
  keystra: () => <KeystraBlueprint />,
  promptkit: () => <PromptKitBlueprint />,
};

export default function ArchitectureDiagram({ slug }: ArchitectureDiagramProps) {
  const renderBlueprint = BLUEPRINTS[slug];
  if (!renderBlueprint) return null;

  return (
    <section>
      <h2 className="text-sm font-mono text-foreground/50 uppercase tracking-widest mb-6 flex items-center gap-2 border-b border-border-subtle pb-2">
        <Cpu className="w-4 h-4 text-accent" /> Architecture Blueprint
      </h2>
      <div className="relative p-4 sm:p-6 bg-surface1 border border-border-subtle rounded-lg overflow-x-auto">
        {/* Blueprint micro-grid */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none opacity-40"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        <div className="relative z-10 min-w-[600px]">
          {renderBlueprint()}
        </div>
        <div className="relative z-10 mt-4 pt-3 border-t border-border-subtle flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono text-foreground/40">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-xs bg-accent/20 border border-accent" />
              Hot Path / Critical Node
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-xs bg-surface1 border border-white/25" />
              Supporting Service
            </span>
          </div>
          <span>BLUEPRINT // {slug.toUpperCase()}</span>
        </div>
      </div>
    </section>
  );
}
