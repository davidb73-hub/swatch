import { useEffect, useRef, useState } from "react";

/**
 * Concept G: "The Audit"
 *
 * A terminal. A 90-day audit log. A transformation.
 *
 * The hero is an unfolding record — line by line — of a fictional Australian
 * organisation's AI capability journey. Every log entry is grounded in
 * the research. The narrative arc is the Ablative proposition:
 * chaos → diagnostic → intervention → governed capability.
 *
 * Tom built a beautiful star field. This is the source code of the stars.
 *
 * Palette:
 *   Terminal: #060c08  (deepest matte black-green)
 *   Default:  #4a6b52  (dim terminal green)
 *   Warn:     #c49a3a  (amber)
 *   Error:    #c0392b  (red)
 *   Info:     #3a8fa8  (cool steel)
 *   Success:  #00c060  (bright green)
 *   Ablative: #7fd4b0  (teal — distinct from system greens)
 *   Muted:    #2e4035  (timestamps, dim)
 */

type LogLevel = "ERROR" | "WARN" | "INFO" | "SUCCESS" | "ABLATIVE" | "SYSTEM";

interface LogEntry {
	ts: string;
	level: LogLevel;
	dim: string;
	msg: string;
}

const LEVEL_COLOR: Record<LogLevel, string> = {
	ERROR: "#c0392b",
	WARN: "#c49a3a",
	INFO: "#3a8fa8",
	SUCCESS: "#00c060",
	ABLATIVE: "#7fd4b0",
	SYSTEM: "#2e4035",
};

const LEVEL_PAD: Record<LogLevel, string> = {
	ERROR: "ERROR  ",
	WARN: "WARN   ",
	INFO: "INFO   ",
	SUCCESS: "SUCCESS",
	ABLATIVE: "ABLATIV",
	SYSTEM: "SYSTEM ",
};

const DIM_PAD = (s: string) => s.padEnd(12, " ");

const LOG: LogEntry[] = [
	// Phase 0: The state of play
	{
		ts: "2025-09-01 08:00:00",
		level: "SYSTEM",
		dim: "init",
		msg: "Organisation diagnostic requested. Entity: MidCorp AU Pty Ltd (680 employees)",
	},
	{
		ts: "2025-09-01 08:00:01",
		level: "ERROR",
		dim: "governance",
		msg: "No AI governance framework detected. Proceeding without guardrails.",
	},
	{
		ts: "2025-09-01 08:00:01",
		level: "ERROR",
		dim: "governance",
		msg: "Board AI KPIs: undefined. ROI measurement: impossible.",
	},
	{
		ts: "2025-09-01 08:00:02",
		level: "WARN",
		dim: "strategy",
		msg: "14 AI tool licences active. Strategic alignment: not found.",
	},
	{
		ts: "2025-09-01 08:00:02",
		level: "WARN",
		dim: "culture",
		msg: "Staff AI literacy baseline: unmeasured. Resistance indicators: elevated.",
	},
	{
		ts: "2025-09-01 08:00:03",
		level: "ERROR",
		dim: "technical",
		msg: "Legacy data integration: 88% of pipelines blocked. AI inputs: contaminated.",
	},
	{
		ts: "2025-09-01 08:00:03",
		level: "WARN",
		dim: "strategy",
		msg: "3 pilots in progress. None have defined success criteria.",
	},
	{
		ts: "2025-09-01 08:00:04",
		level: "ERROR",
		dim: "culture",
		msg: "Accuracy double-standard detected: 91% of staff require AI > human accuracy.",
	},
	{
		ts: "2025-09-01 08:00:04",
		level: "WARN",
		dim: "technical",
		msg: "Agentic AI deployment active. Governance coverage: 22%. Exposure: high.",
	},
	{
		ts: "2025-09-01 08:00:05",
		level: "ERROR",
		dim: "strategy",
		msg: "Pilot-to-production conversion: 0 of 3. Crevasse confirmed.",
	},
	{
		ts: "2025-09-15 09:23:11",
		level: "WARN",
		dim: "governance",
		msg: "Board escalation: CFO requests AI ROI proof. Data unavailable.",
	},
	{
		ts: "2025-10-02 14:07:44",
		level: "ERROR",
		dim: "technical",
		msg: "AI output audit requested by legal. Audit trail: does not exist.",
	},
	{
		ts: "2025-10-14 16:55:02",
		level: "WARN",
		dim: "culture",
		msg: "Staff survey: 68% uncertain how AI decisions are made. Trust: degrading.",
	},
	{
		ts: "2025-11-01 09:00:00",
		level: "SYSTEM",
		dim: "ablative",
		msg: "────────────────────────────────────────────────────────",
	},
	// Phase 1: Ablative diagnostic
	{
		ts: "2025-11-01 09:00:00",
		level: "ABLATIVE",
		dim: "diagnostic",
		msg: "Ablative AI Readiness Diagnostic initiated. Estimated: 60–90 min.",
	},
	{
		ts: "2025-11-01 09:11:30",
		level: "ABLATIVE",
		dim: "diagnostic",
		msg: "Dimension 1 — Strategy: assessing alignment, ownership, sequencing.",
	},
	{
		ts: "2025-11-01 09:28:45",
		level: "ABLATIVE",
		dim: "diagnostic",
		msg: "Dimension 2 — Culture: assessing literacy, trust, change readiness.",
	},
	{
		ts: "2025-11-01 09:44:12",
		level: "ABLATIVE",
		dim: "diagnostic",
		msg: "Dimension 3 — Technical: assessing data integrity, integration, toolchain.",
	},
	{
		ts: "2025-11-01 10:02:57",
		level: "ABLATIVE",
		dim: "diagnostic",
		msg: "Dimension 4 — Governance: assessing accountability, audit, KPIs.",
	},
	{
		ts: "2025-11-01 10:18:09",
		level: "ABLATIVE",
		dim: "score",
		msg: "AI Readiness Score: 28/100. Intervention required before automation.",
	},
	{
		ts: "2025-11-01 10:18:10",
		level: "ABLATIVE",
		dim: "report",
		msg: "Failure points identified: 7. ROI blockers: 4. Governance gaps: critical.",
	},
	{
		ts: "2025-11-01 10:18:11",
		level: "INFO",
		dim: "ablative",
		msg: "Readiness Report delivered. Recommended path: Literacy before automation.",
	},
	{
		ts: "2025-11-15 09:00:00",
		level: "SYSTEM",
		dim: "ablative",
		msg: "────────────────────────────────────────────────────────",
	},
	// Phase 2: Implementation
	{
		ts: "2025-11-15 09:00:00",
		level: "ABLATIVE",
		dim: "phase-1",
		msg: "Phase 1 — Signal & Credibility. Duration: 30 days.",
	},
	{
		ts: "2025-11-22 10:14:33",
		level: "INFO",
		dim: "culture",
		msg: "AI literacy baseline measured: 34% of staff. Rubric: established.",
	},
	{
		ts: "2025-11-28 14:20:01",
		level: "INFO",
		dim: "governance",
		msg: "Accountability matrix drafted. Human-in-loop boundaries: defined.",
	},
	{
		ts: "2025-12-05 09:45:22",
		level: "INFO",
		dim: "strategy",
		msg: "AI ownership assigned: COO sponsor confirmed. KPI framework: drafted.",
	},
	{
		ts: "2025-12-14 16:30:00",
		level: "SUCCESS",
		dim: "phase-1",
		msg: "Phase 1 complete. Readiness Score: 41/100 (+46%). Foundation: verified.",
	},
	{
		ts: "2025-12-15 09:00:00",
		level: "ABLATIVE",
		dim: "phase-2",
		msg: "Phase 2 — Conversion & Proof. Duration: 30 days.",
	},
	{
		ts: "2025-12-20 11:02:44",
		level: "INFO",
		dim: "technical",
		msg: "Workflow redesign initiated: accounts-payable automation scoped.",
	},
	{
		ts: "2026-01-06 09:15:33",
		level: "INFO",
		dim: "culture",
		msg: "Staff AI literacy: 58% certified (+24pp). SIE mindset framework: deployed.",
	},
	{
		ts: "2026-01-09 14:44:11",
		level: "INFO",
		dim: "governance",
		msg: "Audit trail infrastructure: operational. Board reporting: enabled.",
	},
	{
		ts: "2026-01-14 10:07:55",
		level: "SUCCESS",
		dim: "technical",
		msg: "First pilot entered production: invoice processing. Accuracy: 96.4%.",
	},
	{
		ts: "2026-01-14 10:08:02",
		level: "INFO",
		dim: "governance",
		msg: "ROI measurement live: $47,000 annualised efficiency gain. Benchmarkable.",
	},
	{
		ts: "2026-01-15 09:00:00",
		level: "SUCCESS",
		dim: "phase-2",
		msg: "Phase 2 complete. Readiness Score: 61/100 (+49%). First ROI: confirmed.",
	},
	{
		ts: "2026-01-16 09:00:00",
		level: "ABLATIVE",
		dim: "phase-3",
		msg: "Phase 3 — Scale & Advantage. Duration: 30 days.",
	},
	{
		ts: "2026-01-24 11:20:10",
		level: "INFO",
		dim: "strategy",
		msg: "Transformation pipeline: 3 additional workflows identified. Priority: ranked.",
	},
	{
		ts: "2026-02-01 09:30:00",
		level: "SUCCESS",
		dim: "culture",
		msg: "Staff AI literacy: 74% certified. Resistance indicators: minimal.",
	},
	{
		ts: "2026-02-08 14:15:44",
		level: "SUCCESS",
		dim: "governance",
		msg: "AI governance framework ratified by board. KPIs: embedded in exec scorecards.",
	},
	{
		ts: "2026-02-12 10:00:00",
		level: "SUCCESS",
		dim: "technical",
		msg: "Second pilot in production: customer query triage. ROI: $82,000 annualised.",
	},
	{
		ts: "2026-02-14 16:00:00",
		level: "SUCCESS",
		dim: "strategy",
		msg: "AI Centre of Excellence: established. Repeatable capability: documented.",
	},
	{
		ts: "2026-02-15 09:00:00",
		level: "SYSTEM",
		dim: "ablative",
		msg: "────────────────────────────────────────────────────────",
	},
	// Final score
	{
		ts: "2026-02-15 09:00:01",
		level: "ABLATIVE",
		dim: "score",
		msg: "TRANSFORMATION COMPLETE. AI Readiness Score: 74/100 (+164%).",
	},
	{
		ts: "2026-02-15 09:00:02",
		level: "ABLATIVE",
		dim: "score",
		msg: "Total ROI confirmed: $147,000 annualised (measured). Governance: audit-grade.",
	},
	{
		ts: "2026-02-15 09:00:03",
		level: "SUCCESS",
		dim: "ablative",
		msg: "Governed, measurable AI capability: operational. Ready to scale.",
	},
	{
		ts: "2026-02-15 09:00:04",
		level: "SYSTEM",
		dim: "ablative",
		msg: "────────────────────────────────────────────────────────",
	},
];

const BLINK_MS = 530;

export default function ConceptG() {
	const [visible, setVisible] = useState(0); // how many lines shown
	const [blink, setBlink] = useState(true);
	const [hovered, setHovered] = useState<number | null>(null);
	const bottomRef = useRef<HTMLDivElement>(null);
	const containerRef = useRef<HTMLDivElement>(null);

	// Type out entries one by one
	useEffect(() => {
		if (visible >= LOG.length) return;
		const delay = visible === 0 ? 200 : Math.random() * 60 + 18;
		const t = setTimeout(() => setVisible((v) => v + 1), delay);
		return () => clearTimeout(t);
	}, [visible]);

	// Scroll to bottom as lines appear
	useEffect(() => {
		bottomRef.current?.scrollIntoView({ behavior: "smooth" });
	}, [visible]);

	// Cursor blink
	useEffect(() => {
		const t = setInterval(() => setBlink((b) => !b), BLINK_MS);
		return () => clearInterval(t);
	}, []);

	return (
		<div
			style={{
				position: "fixed",
				inset: 0,
				background: "#060c08",
				overflow: "hidden",
				display: "flex",
				flexDirection: "column",
			}}
		>
			{/* Header bar */}
			<div
				style={{
					flexShrink: 0,
					padding: "10px 24px",
					borderBottom: "1px solid rgba(74,107,82,0.25)",
					display: "flex",
					alignItems: "center",
					justifyContent: "space-between",
					fontFamily: "'Courier New', monospace",
				}}
			>
				<div style={{ display: "flex", alignItems: "center", gap: 20 }}>
					<div
						style={{
							fontSize: 11,
							letterSpacing: "0.18em",
							color: "#7fd4b0",
							opacity: 0.8,
						}}
					>
						/ablativ/ audit-trail v2026.1
					</div>
					<div
						style={{
							fontSize: 8,
							letterSpacing: "0.2em",
							color: "#2e4035",
							textTransform: "uppercase",
						}}
					>
						SESSION: 2025-09-01 → 2026-02-15 · ENTITY: MIDCORP AU PTY LTD
					</div>
				</div>

				<nav
					style={{ display: "flex", gap: 24 }}
				>
					{["Model", "Practice", "Platform", "About"].map((item) => (
						<div
							key={item}
							style={{
								fontSize: 8,
								letterSpacing: "0.2em",
								textTransform: "uppercase",
								color: "#2e4035",
								fontFamily: "'Courier New', monospace",
							}}
						>
							{item}
						</div>
					))}
				</nav>
			</div>

			{/* Log area */}
			<div
				ref={containerRef}
				style={{
					flex: 1,
					overflow: "auto",
					padding: "18px 24px 24px",
					fontFamily: "'Courier New', Courier, monospace",
					fontSize: 12,
					lineHeight: 1.65,
				}}
			>
				{LOG.slice(0, visible).map((entry, i) => {
					const isHov = hovered === i;
					const isSep = entry.msg.startsWith("───");
					if (isSep) {
						return (
							<div
								key={i}
								style={{
									color: "#2e4035",
									fontSize: 11,
									margin: "6px 0",
									letterSpacing: "0.04em",
								}}
							>
								{entry.msg}
							</div>
						);
					}
					return (
						<div
							key={i}
							onMouseEnter={() => setHovered(i)}
							onMouseLeave={() => setHovered(null)}
							style={{
								display: "flex",
								gap: 12,
								padding: "1px 4px",
								borderRadius: 2,
								background: isHov ? "rgba(0,200,80,0.06)" : "transparent",
								opacity: isHov ? 1 : 0.5,
								transition: "background 80ms, opacity 120ms",
								cursor: "default",
								alignItems: "baseline",
							}}
						>
							{/* Timestamp */}
							<span
								style={{
									color: "#2e4035",
									fontSize: 10,
									flexShrink: 0,
									letterSpacing: "0.04em",
								}}
							>
								{entry.ts}
							</span>

							{/* Level */}
							<span
								style={{
									color: LEVEL_COLOR[entry.level],
									fontSize: 10,
									fontWeight: 700,
									flexShrink: 0,
									letterSpacing: "0.06em",
									width: 56,
								}}
							>
								{LEVEL_PAD[entry.level]}
							</span>

							{/* Dimension */}
							<span
								style={{
									color: "#3a5445",
									fontSize: 10,
									flexShrink: 0,
									width: 88,
									letterSpacing: "0.04em",
								}}
							>
								{DIM_PAD(entry.dim)}
							</span>

							{/* Message */}
							<span
								style={{
									color:
										entry.level === "SUCCESS"
											? "#00c060"
											: entry.level === "ABLATIVE"
												? "#7fd4b0"
												: entry.level === "ERROR"
													? "#c0392b"
													: entry.level === "WARN"
														? "#c49a3a"
														: entry.level === "INFO"
															? "#5aa8c0"
															: "#4a6b52",
									opacity: isHov ? 1 : 0.9,
									transition: "opacity 80ms",
								}}
							>
								{entry.msg}
							</span>
						</div>
					);
				})}

				{/* Cursor */}
				<div
					style={{
						display: "flex",
						alignItems: "center",
						gap: 12,
						padding: "1px 4px",
						marginTop: 2,
					}}
				>
					<span
						style={{
							color: "#2e4035",
							fontSize: 10,
							letterSpacing: "0.04em",
						}}
					>
						{visible < LOG.length
							? LOG[visible]?.ts ?? "..."
							: "2026-02-15 09:00:05"}
					</span>
					<span
						style={{
							display: "inline-block",
							width: 8,
							height: 14,
							background: blink ? "#00c060" : "transparent",
							transition: "background 60ms",
							verticalAlign: "middle",
							flexShrink: 0,
						}}
					/>
				</div>

				<div ref={bottomRef} />
			</div>

			{/* Progress bar */}
			<div
				style={{
					flexShrink: 0,
					height: 2,
					background: "#0d1810",
				}}
			>
				<div
					style={{
						height: "100%",
						width: `${(visible / LOG.length) * 100}%`,
						background: "#00c060",
						transition: "width 200ms ease-out",
						opacity: 0.6,
					}}
				/>
			</div>

			{/* Status bar */}
			<div
				style={{
					flexShrink: 0,
					padding: "5px 24px",
					borderTop: "1px solid rgba(74,107,82,0.2)",
					display: "flex",
					justifyContent: "space-between",
					alignItems: "center",
					fontFamily: "'Courier New', monospace",
					fontSize: 8,
					letterSpacing: "0.14em",
					textTransform: "uppercase",
					color: "#2e4035",
				}}
			>
				<div>
					{visible < LOG.length
						? `STREAMING — ${visible}/${LOG.length} ENTRIES`
						: `COMPLETE — ${LOG.length} ENTRIES — SCORE 28→74 (+164%)`}
				</div>
				<div>
					ABLATIVE · AUDIT-TRAIL · AUSTRALIAN MID-MARKET AI READINESS
				</div>
			</div>
		</div>
	);
}
