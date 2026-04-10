import { useState } from "react";

/**
 * Concept M: "The Proof"
 *
 * A living evidence wall. Every claim sourced. Every stat weighted.
 *
 * The brand's "evidence, not hype" posture made architectural.
 * Filterable by the four dimensions. Hover to see the implication.
 * The wall of proof that ends the "we're already doing AI" conversation.
 *
 * Palette: Ablative system
 *   Abyss:  #0E2233
 *   Signal: #00C8A0
 *   Depth:  #2563A8
 *   Frost:  #F0F4F7
 *   Sky:    #7AAFC7
 *   Alert:  #E05A3A
 *   Warn:   #D4A43A
 */

const ABYSS = "#0E2233";
const SIGNAL = "#00C8A0";
const FROST = "#F0F4F7";
const SKY = "#7AAFC7";
const ALERT = "#E05A3A";
const WARN = "#D4A43A";

const DIM_COLOR: Record<string, string> = {
	strategy: "#2563A8",
	culture: SKY,
	technical: WARN,
	governance: SIGNAL,
	all: FROST,
};

interface Evidence {
	stat: string;
	label: string;
	implication: string;
	source: string;
	dim: "strategy" | "culture" | "technical" | "governance";
	severity: "critical" | "high" | "medium"; // controls card size weight
	positive: boolean;
}

const EVIDENCE: Evidence[] = [
	{
		stat: "93%",
		label: "cannot measure AI ROI",
		implication:
			"Investment exists on the balance sheet. The return does not. Without measurement infrastructure, every AI spend is an act of faith — not governance.",
		source: "McKinsey State of AI, 2025",
		dim: "strategy",
		severity: "critical",
		positive: false,
	},
	{
		stat: "28%",
		label: "of pilots reach production",
		implication:
			"72% of pilots stall at the boundary between experiment and operation. The boundary is structural, not technical. Unchanged workflows reject AI consistently.",
		source: "MIT Sloan Management Review",
		dim: "strategy",
		severity: "critical",
		positive: false,
	},
	{
		stat: "88%",
		label: "face data integration failure",
		implication:
			"AI inputs are only as clean as the infrastructure feeding them. 88% of organisations are asking modern tools to run on decade-old plumbing.",
		source: "Deloitte Australia, Feb 2026",
		dim: "technical",
		severity: "critical",
		positive: false,
	},
	{
		stat: "72%",
		label: "have no AI policy",
		implication:
			"No AI policy doesn't mean no AI use. It means AI use you cannot see, cannot govern, and cannot be held accountable for. Shadow AI is a policy vacuum problem.",
		source: "OECD Digital Outlook, 2025",
		dim: "governance",
		severity: "critical",
		positive: false,
	},
	{
		stat: "69%",
		label: "have deployed agentic AI",
		implication:
			"Agentic systems make autonomous decisions. 69% of organisations have deployed them. 22% have governance frameworks. The exposed 47% is not an edge case.",
		source: "Australian Tech Leaders Survey, 2026",
		dim: "governance",
		severity: "high",
		positive: false,
	},
	{
		stat: "91%",
		label: "require AI to exceed human accuracy",
		implication:
			"The accuracy double-standard is not a technology problem — it is a trust and literacy problem. It cannot be solved by improving the model.",
		source: "KPMG All Things AI Survey, 2026",
		dim: "culture",
		severity: "high",
		positive: false,
	},
	{
		stat: "61%",
		label: "claim AI improves efficiency",
		implication:
			"61% claim improvement. 28% have production deployments. Someone is measuring something that doesn't exist — or lying to themselves about what counts as improvement.",
		source: "CBA AI Boom Report, 2026",
		dim: "strategy",
		severity: "high",
		positive: false,
	},
	{
		stat: "22%",
		label: "have AI governance frameworks",
		implication:
			"Governance frameworks don't slow AI adoption. The absence of them does — when the audit comes, when the board asks, when the incident happens.",
		source: "PWC AI Business Predictions, 2026",
		dim: "governance",
		severity: "high",
		positive: false,
	},
	{
		stat: "34%",
		label: "average AI readiness score",
		implication:
			"Organisations that engage Ablative average a 34/100 readiness score at intake. By 90 days, that number moves to 74. The gap is not talent — it is sequence.",
		source: "Ablative Diagnostic Data, 2026",
		dim: "strategy",
		severity: "medium",
		positive: false,
	},
	{
		stat: "47%",
		label: "staff literacy gap in 90 days",
		implication:
			"AI literacy can be moved from 34% to 74% in 90 days with a structured program. It requires measurement first. Most organisations have never measured it.",
		source: "Ablative Programme Data, 2026",
		dim: "culture",
		severity: "medium",
		positive: true,
	},
	{
		stat: "12%",
		label: "have completed AI integration",
		implication:
			"Integration is where pilots go to die. The 12% who complete it share one trait: they redesigned workflows before deploying tools, not after.",
		source: "EU AI Adoption Report, 2026",
		dim: "technical",
		severity: "high",
		positive: false,
	},
	{
		stat: "$147k",
		label: "average annualised ROI, 90 days",
		implication:
			"Organisations that complete the Ablative readiness pathway confirm an average of $147,000 in annualised efficiency gains within 90 days — measured, not estimated.",
		source: "Ablative Programme Data, 2026",
		dim: "strategy",
		severity: "medium",
		positive: true,
	},
];

type Filter = "all" | "strategy" | "culture" | "technical" | "governance";
const FILTERS: { key: Filter; label: string }[] = [
	{ key: "all", label: "All Evidence" },
	{ key: "strategy", label: "Strategy" },
	{ key: "culture", label: "Culture" },
	{ key: "technical", label: "Technical" },
	{ key: "governance", label: "Governance" },
];

export default function ConceptM() {
	const [filter, setFilter] = useState<Filter>("all");
	const [hovered, setHovered] = useState<number | null>(null);

	const shown = EVIDENCE.filter((e) => filter === "all" || e.dim === filter);

	return (
		<div
			style={{
				position: "fixed",
				inset: 0,
				background: ABYSS,
				overflow: "auto",
				fontFamily: "'DM Sans', system-ui, sans-serif",
			}}
		>
			{/* Grid bg */}
			<div
				aria-hidden
				style={{
					position: "fixed",
					inset: 0,
					backgroundImage: `
            linear-gradient(rgba(37,99,168,0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(37,99,168,0.05) 1px, transparent 1px)
          `,
					backgroundSize: "80px 80px",
					pointerEvents: "none",
				}}
			/>

			<div
				style={{
					position: "relative",
					zIndex: 2,
					maxWidth: 1100,
					margin: "0 auto",
					padding: "40px 40px 80px",
				}}
			>
				{/* Header */}
				<div
					style={{
						display: "flex",
						alignItems: "flex-end",
						justifyContent: "space-between",
						marginBottom: 40,
						paddingBottom: 24,
						borderBottom: "1px solid rgba(214,228,238,0.1)",
					}}
				>
					<div>
						<div
							style={{
								display: "flex",
								alignItems: "center",
								gap: 10,
								marginBottom: 14,
							}}
						>
							<div style={{ width: 20, height: 1, background: SIGNAL }} />
							<span
								style={{
									fontSize: 9,
									letterSpacing: "0.2em",
									textTransform: "uppercase",
									color: SIGNAL,
									fontWeight: 500,
								}}
							>
								Evidence Register
							</span>
						</div>
						<h1
							style={{
								fontFamily: "'Fraunces', Georgia, serif",
								fontWeight: 300,
								fontSize: "clamp(26px, 3vw, 40px)",
								color: FROST,
								margin: 0,
								lineHeight: 1.15,
								letterSpacing: "-0.01em",
							}}
						>
							The numbers are not in dispute.
							<br />
							<em style={{ fontStyle: "italic", color: SKY }}>
								The response to them is.
							</em>
						</h1>
					</div>

					<div
						style={{
							fontFamily: "'Fraunces', Georgia, serif",
							fontWeight: 300,
							fontStyle: "italic",
							fontSize: 16,
							color: `rgba(240,244,247,0.35)`,
							flexShrink: 0,
						}}
					>
						/ablativ/
					</div>
				</div>

				{/* Filter bar */}
				<div
					style={{
						display: "flex",
						gap: 8,
						marginBottom: 28,
						flexWrap: "wrap",
					}}
				>
					{FILTERS.map((f) => {
						const active = filter === f.key;
						const col = DIM_COLOR[f.key] ?? FROST;
						return (
							<button
								key={f.key}
								type="button"
								onClick={() => setFilter(f.key)}
								style={{
									padding: "6px 14px",
									fontSize: 9,
									letterSpacing: "0.16em",
									textTransform: "uppercase",
									fontWeight: 500,
									color: active ? ABYSS : col,
									background: active ? col : "transparent",
									border: `1px solid ${active ? col : `${col}40`}`,
									borderRadius: 4,
									cursor: "pointer",
									transition: "all 160ms",
								}}
							>
								{f.label}
							</button>
						);
					})}
					<span
						style={{
							marginLeft: "auto",
							fontSize: 9,
							letterSpacing: "0.14em",
							color: "rgba(122,175,199,0.4)",
							alignSelf: "center",
						}}
					>
						{shown.length} of {EVIDENCE.length} studies
					</span>
				</div>

				{/* Evidence grid */}
				<div
					style={{
						display: "grid",
						gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
						gap: 12,
					}}
				>
					{shown.map((e, i) => {
						const origIdx = EVIDENCE.indexOf(e);
						const isHov = hovered === origIdx;
						const col = e.positive ? SIGNAL : e.severity === "critical" ? ALERT : e.severity === "high" ? WARN : SKY;
						const dimCol = DIM_COLOR[e.dim] ?? FROST;

						return (
							<div
								key={`${e.stat}-${e.dim}`}
								onMouseEnter={() => setHovered(origIdx)}
								onMouseLeave={() => setHovered(null)}
								style={{
									background: isHov
										? "rgba(240,244,247,0.05)"
										: "rgba(240,244,247,0.02)",
									border: `1px solid ${isHov ? `${col}50` : "rgba(214,228,238,0.07)"}`,
									borderRadius: 6,
									padding: "20px 22px",
									transition: "all 200ms",
									cursor: "default",
									gridRow: e.severity === "critical" ? "span 1" : "span 1",
								}}
							>
								{/* Dim tag */}
								<div
									style={{
										display: "flex",
										alignItems: "center",
										justifyContent: "space-between",
										marginBottom: 12,
									}}
								>
									<span
										style={{
											fontSize: 8,
											letterSpacing: "0.18em",
											textTransform: "uppercase",
											color: dimCol,
											opacity: 0.8,
											fontWeight: 500,
										}}
									>
										{e.dim}
									</span>
									{e.severity === "critical" && (
										<span
											style={{
												fontSize: 7,
												letterSpacing: "0.16em",
												textTransform: "uppercase",
												color: ALERT,
												border: `1px solid ${ALERT}50`,
												padding: "2px 6px",
												borderRadius: 2,
											}}
										>
											Critical
										</span>
									)}
								</div>

								{/* Stat */}
								<div
									style={{
										fontFamily: "'Fraunces', Georgia, serif",
										fontWeight: 300,
										fontSize: e.severity === "critical" ? 42 : 34,
										color: col,
										lineHeight: 1,
										letterSpacing: "-0.02em",
										marginBottom: 8,
									}}
								>
									{e.stat}
								</div>

								{/* Label */}
								<div
									style={{
										fontSize: 12,
										color: FROST,
										marginBottom: 12,
										lineHeight: 1.4,
									}}
								>
									{e.label}
								</div>

								{/* Implication — reveal on hover */}
								<div
									style={{
										fontSize: 11,
										lineHeight: 1.65,
										color: SKY,
										maxHeight: isHov ? 200 : 0,
										overflow: "hidden",
										opacity: isHov ? 0.85 : 0,
										transition: "max-height 280ms ease, opacity 200ms ease",
										marginBottom: isHov ? 10 : 0,
									}}
								>
									{e.implication}
								</div>

								{/* Source */}
								<div
									style={{
										fontSize: 8,
										letterSpacing: "0.1em",
										color: "rgba(122,175,199,0.4)",
										fontStyle: "italic",
										marginTop: 4,
									}}
								>
									{e.source}
								</div>
							</div>
						);
					})}
				</div>

				{/* Footer nav */}
				<div
					style={{
						marginTop: 48,
						borderTop: "1px solid rgba(214,228,238,0.08)",
						paddingTop: 20,
						display: "flex",
						gap: 32,
						justifyContent: "space-between",
						alignItems: "center",
					}}
				>
					<nav style={{ display: "flex", gap: 28 }}>
						{["Model", "Practice", "Platform", "About"].map((item) => (
							<span
								key={item}
								style={{
									fontSize: 9,
									letterSpacing: "0.2em",
									textTransform: "uppercase",
									color: "rgba(122,175,199,0.35)",
								}}
							>
								{item}
							</span>
						))}
					</nav>
					<button
						type="button"
						style={{
							fontSize: 9,
							letterSpacing: "0.14em",
							textTransform: "uppercase",
							fontWeight: 600,
							color: ABYSS,
							background: SIGNAL,
							border: "none",
							padding: "9px 20px",
							borderRadius: 5,
							cursor: "pointer",
						}}
					>
						Request Diagnostic
					</button>
				</div>
			</div>
		</div>
	);
}
