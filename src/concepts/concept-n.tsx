import { useState } from "react";

/**
 * Concept N: "The Contrast"
 *
 * The competitive argument. Made structural.
 *
 * Left column: what the market sells.
 * Right column: what Ablative builds.
 * Every row is a direct rebuttal.
 *
 * This is the concept that ends the "we already have a consultant for that"
 * conversation. CFOs read tables. Give them a table.
 *
 * Light mode. Two columns. No decoration. Just the argument.
 *
 * Palette: document precision
 *   Paper:   #F8F7F4
 *   Ink:     #141412
 *   Deficit: column left — warm muted
 *   Ablative: column right — cool teal
 *   Rule:    #E0DDD8
 */

const PAPER = "#F8F7F4";
const INK = "#141412";
const RULE = "#E0DDD8";
const SIGNAL = "#00836A";
const MUTED = "#7A7873";
const WARM_BG = "#FAF7F2";
const COOL_BG = "#F2F8F6";

interface Row {
	dimension: string;
	theirs: string;
	ours: string;
	theirsDetail: string;
	oursDetail: string;
}

const ROWS: Row[] = [
	{
		dimension: "What they sell you",
		theirs: "Tools, licences, and access",
		ours: "Capability embedded in your workflows",
		theirsDetail:
			"14 tool licences per organisation, on average. Most underused within six months. None of them change how decisions are made.",
		oursDetail:
			"Workflow redesign before tooling. People and process before software. The capability survives if the tool is replaced.",
	},
	{
		dimension: "How they start",
		theirs: "A proposal and a Statement of Work",
		ours: "A diagnostic before a recommendation",
		theirsDetail:
			"The proposal assumes the intervention before the problem is measured. The SOW locks scope before readiness is known.",
		oursDetail:
			"We score your organisation across four dimensions before we recommend anything. You receive the report whether you proceed or not.",
	},
	{
		dimension: "How they measure success",
		theirs: "Delivery of outputs (workshops, decks, reports)",
		ours: "Movement in your readiness score",
		theirsDetail:
			"93% of organisations cannot measure AI ROI. Most consulting engagements contribute to this problem — not because of bad intent, but because measurement is never built in.",
		oursDetail:
			"Every engagement is benchmarked, scored, and repeatable. You can measure what changed. So can your board.",
	},
	{
		dimension: "Who they design for",
		theirs: "The executive who approved the budget",
		ours: "The organisation that has to operate the result",
		theirsDetail:
			"Most AI strategy decks are designed to be approved, not implemented. The gap between the deck and the workflow is where 72% of pilots die.",
		oursDetail:
			"Literacy before automation. Workflow redesign before tooling. Governance before scale. The sequence is designed to be operational, not presentable.",
	},
	{
		dimension: "What they leave behind",
		theirs: "A strategy document and a follow-on engagement",
		ours: "Repeatable AI capability you own",
		theirsDetail:
			"Dependency is a business model. The next engagement is already in the proposal.",
		oursDetail:
			"Clients graduate. The capability is embedded in people, documented in workflows, and governed by frameworks that belong to the organisation.",
	},
	{
		dimension: "What happens at audit",
		theirs: "Difficult to demonstrate what was built",
		ours: "Scored, documented, evidence-grade",
		theirsDetail:
			"When the board asks what the AI investment produced, the honest answer in most organisations is: we are not sure.",
		oursDetail:
			"Every Ablative engagement produces benchmarkable outputs: readiness scores, workflow documentation, governance frameworks, and ROI measurement.",
	},
];

export default function ConceptN() {
	const [expandedRow, setExpandedRow] = useState<number | null>(null);
	const [hoveredCol, setHoveredCol] = useState<"theirs" | "ours" | null>(null);

	return (
		<div
			style={{
				position: "fixed",
				inset: 0,
				background: PAPER,
				overflow: "auto",
				fontFamily: "'DM Sans', system-ui, sans-serif",
				color: INK,
			}}
		>
			<div
				style={{
					maxWidth: 1000,
					margin: "0 auto",
					padding: "48px 40px 80px",
				}}
			>
				{/* Header */}
				<div
					style={{
						marginBottom: 40,
						paddingBottom: 28,
						borderBottom: `2px solid ${INK}`,
					}}
				>
					<div
						style={{
							display: "flex",
							justifyContent: "space-between",
							alignItems: "flex-start",
						}}
					>
						<div>
							<div
								style={{
									fontSize: 9,
									letterSpacing: "0.2em",
									textTransform: "uppercase",
									color: SIGNAL,
									fontWeight: 600,
									marginBottom: 12,
									display: "flex",
									alignItems: "center",
									gap: 8,
								}}
							>
								<div
									style={{
										width: 16,
										height: 1,
										background: SIGNAL,
									}}
								/>
								Competitive Analysis
							</div>
							<h1
								style={{
									fontFamily: "'Fraunces', Georgia, serif",
									fontWeight: 300,
									fontSize: "clamp(24px, 3vw, 38px)",
									margin: 0,
									lineHeight: 1.15,
									letterSpacing: "-0.01em",
									color: INK,
								}}
							>
								What the market sells.
								<br />
								<em
									style={{
										fontStyle: "italic",
										color: SIGNAL,
									}}
								>
									What Ablative builds.
								</em>
							</h1>
						</div>
						<div
							style={{
								fontFamily: "'Fraunces', Georgia, serif",
								fontWeight: 300,
								fontStyle: "italic",
								fontSize: 16,
								color: `rgba(20,20,18,0.3)`,
								flexShrink: 0,
								paddingTop: 4,
							}}
						>
							/ablativ/
						</div>
					</div>
				</div>

				{/* Column headers */}
				<div
					style={{
						display: "grid",
						gridTemplateColumns: "200px 1fr 1fr",
						gap: "0 2px",
						marginBottom: 2,
					}}
				>
					<div />
					<div
						onMouseEnter={() => setHoveredCol("theirs")}
						onMouseLeave={() => setHoveredCol(null)}
						style={{
							background: hoveredCol === "theirs" ? "#F5EFE8" : WARM_BG,
							padding: "16px 24px",
							borderRadius: "4px 4px 0 0",
							transition: "background 160ms",
						}}
					>
						<div
							style={{
								fontSize: 8,
								letterSpacing: "0.2em",
								textTransform: "uppercase",
								color: MUTED,
								marginBottom: 6,
							}}
						>
							The Market
						</div>
						<div
							style={{
								fontFamily: "'Fraunces', Georgia, serif",
								fontWeight: 300,
								fontSize: 18,
								color: INK,
								fontStyle: "italic",
							}}
						>
							AI consulting, as usual
						</div>
					</div>
					<div
						onMouseEnter={() => setHoveredCol("ours")}
						onMouseLeave={() => setHoveredCol(null)}
						style={{
							background: hoveredCol === "ours" ? "#E8F5F1" : COOL_BG,
							padding: "16px 24px",
							borderRadius: "4px 4px 0 0",
							borderLeft: `3px solid ${SIGNAL}`,
							transition: "background 160ms",
						}}
					>
						<div
							style={{
								fontSize: 8,
								letterSpacing: "0.2em",
								textTransform: "uppercase",
								color: SIGNAL,
								fontWeight: 600,
								marginBottom: 6,
							}}
						>
							Ablative
						</div>
						<div
							style={{
								fontFamily: "'Fraunces', Georgia, serif",
								fontWeight: 300,
								fontSize: 18,
								color: INK,
								fontStyle: "italic",
							}}
						>
							Governed capability
						</div>
					</div>
				</div>

				{/* Rows */}
				{ROWS.map((row, i) => {
					const isExp = expandedRow === i;
					return (
						<div
							key={row.dimension}
							onClick={() => setExpandedRow(isExp ? null : i)}
							style={{
								display: "grid",
								gridTemplateColumns: "200px 1fr 1fr",
								gap: "0 2px",
								marginBottom: 2,
								cursor: "pointer",
							}}
						>
							{/* Dimension label */}
							<div
								style={{
									background: isExp ? "rgba(20,20,18,0.06)" : "rgba(20,20,18,0.03)",
									padding: "14px 16px",
									display: "flex",
									alignItems: "center",
									transition: "background 160ms",
								}}
							>
								<span
									style={{
										fontSize: 9,
										letterSpacing: "0.12em",
										textTransform: "uppercase",
										color: MUTED,
										lineHeight: 1.4,
										fontWeight: 500,
									}}
								>
									{row.dimension}
								</span>
							</div>

							{/* Their approach */}
							<div
								style={{
									background: isExp ? "#F5EFE8" : WARM_BG,
									padding: "14px 24px",
									borderBottom: `1px solid ${RULE}`,
									transition: "background 160ms",
								}}
							>
								<div
									style={{
										fontSize: 13,
										color: INK,
										lineHeight: 1.45,
										marginBottom: isExp ? 10 : 0,
									}}
								>
									{row.theirs}
								</div>
								<div
									style={{
										fontSize: 11,
										lineHeight: 1.65,
										color: MUTED,
										maxHeight: isExp ? 120 : 0,
										overflow: "hidden",
										opacity: isExp ? 1 : 0,
										transition: "max-height 280ms ease, opacity 200ms",
									}}
								>
									{row.theirsDetail}
								</div>
							</div>

							{/* Ablative approach */}
							<div
								style={{
									background: isExp ? "#E8F5F1" : COOL_BG,
									padding: "14px 24px",
									borderBottom: `1px solid ${RULE}`,
									borderLeft: `3px solid ${isExp ? SIGNAL : `${SIGNAL}40`}`,
									transition: "background 160ms, border-color 160ms",
								}}
							>
								<div
									style={{
										fontSize: 13,
										color: INK,
										lineHeight: 1.45,
										fontWeight: isExp ? 500 : 400,
										marginBottom: isExp ? 10 : 0,
										transition: "font-weight 160ms",
									}}
								>
									{row.ours}
								</div>
								<div
									style={{
										fontSize: 11,
										lineHeight: 1.65,
										color: SIGNAL,
										maxHeight: isExp ? 120 : 0,
										overflow: "hidden",
										opacity: isExp ? 0.85 : 0,
										transition: "max-height 280ms ease, opacity 200ms",
									}}
								>
									{row.oursDetail}
								</div>
							</div>
						</div>
					);
				})}

				{/* CTA row */}
				<div
					style={{
						display: "grid",
						gridTemplateColumns: "200px 1fr 1fr",
						gap: "0 2px",
						marginTop: 2,
					}}
				>
					<div />
					<div
						style={{
							background: WARM_BG,
							padding: "20px 24px",
							borderRadius: "0 0 4px 4px",
						}}
					>
						<div
							style={{
								fontSize: 11,
								fontStyle: "italic",
								fontFamily: "'Fraunces', Georgia, serif",
								color: MUTED,
							}}
						>
							"61% claim AI is improving efficiency.
							<br />
							Only 28% have moved a pilot to production."
						</div>
					</div>
					<div
						style={{
							background: COOL_BG,
							padding: "20px 24px",
							borderRadius: "0 0 4px 4px",
							borderLeft: `3px solid ${SIGNAL}`,
							display: "flex",
							alignItems: "center",
							gap: 20,
						}}
					>
						<div style={{ flex: 1 }}>
							<div
								style={{
									fontSize: 11,
									color: INK,
									lineHeight: 1.5,
									marginBottom: 12,
								}}
							>
								A 60–90 minute diagnostic scores your readiness across all four
								dimensions. Delivered in 5 days.
							</div>
						</div>
						<button
							type="button"
							style={{
								flexShrink: 0,
								padding: "10px 20px",
								background: SIGNAL,
								color: "#fff",
								border: "none",
								fontSize: 9,
								letterSpacing: "0.16em",
								textTransform: "uppercase",
								fontWeight: 600,
								cursor: "pointer",
								borderRadius: 4,
								whiteSpace: "nowrap",
							}}
						>
							Request Diagnostic
						</button>
					</div>
				</div>

				{/* Hint */}
				<div
					style={{
						marginTop: 16,
						textAlign: "center",
						fontSize: 8,
						letterSpacing: "0.16em",
						color: MUTED,
						textTransform: "uppercase",
						opacity: 0.5,
					}}
				>
					Click any row to expand
				</div>

				{/* Bottom nav */}
				<div
					style={{
						marginTop: 48,
						borderTop: `1px solid ${RULE}`,
						paddingTop: 20,
						display: "flex",
						gap: 28,
					}}
				>
					{["Model", "Practice", "Platform", "About"].map((item) => (
						<span
							key={item}
							style={{
								fontSize: 9,
								letterSpacing: "0.2em",
								textTransform: "uppercase",
								color: MUTED,
								fontFamily: "'DM Sans', system-ui",
							}}
						>
							{item}
						</span>
					))}
				</div>
			</div>
		</div>
	);
}
