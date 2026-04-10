import { useEffect, useRef, useState } from "react";

/**
 * Concept K: "The Dispatch"
 *
 * An intelligence dispatch. Bloomberg meets The Australian Financial Review.
 * Evidence-dense editorial, modelled on how Australian CFOs and COOs
 * actually consume information: structured, data-forward, no decoration.
 *
 * The entire brand argument — laid out as a one-page intelligence brief.
 * Every stat from the research. Every claim sourced. No hype.
 *
 * "If you can't measure it, you don't have an AI program. You have an AI expense."
 *
 * Palette: financial editorial
 *   Paper: #FAFAF7  (newsprint white)
 *   Ink:   #111110
 *   Rule:  #DDDDD8  (column rules)
 *   Signal:#00836A  (teal accents — sparingly)
 *   Alert: #B01010  (red for negative stats)
 *   Muted: #777773
 */

const PAPER = "#FAFAF7";
const INK = "#111110";
const RULE = "#DDDDD8";
const SIGNAL_C = "#00836A";
const ALERT = "#B01010";
const MUTED = "#777773";

interface DataPoint {
	value: string;
	label: string;
	source: string;
	positive: boolean;
}

const DATA: DataPoint[] = [
	{
		value: "93%",
		label: "Cannot measure AI ROI",
		source: "McKinsey State of AI, 2025",
		positive: false,
	},
	{
		value: "28%",
		label: "Pilots reach production",
		source: "MIT Sloan Management Review",
		positive: false,
	},
	{
		value: "88%",
		label: "Face integration failure",
		source: "Deloitte Australia, Feb 2026",
		positive: false,
	},
	{
		value: "72%",
		label: "No AI policy in place",
		source: "OECD Digital Outlook, 2025",
		positive: false,
	},
	{
		value: "69%",
		label: "Agentic AI deployed",
		source: "Australian Tech Leaders Survey, 2026",
		positive: true,
	},
	{
		value: "22%",
		label: "Have governance frameworks",
		source: "PWC AI Business Predictions, 2026",
		positive: false,
	},
];

const HEADLINES = [
	{
		slug: "ROI",
		line: "If you can't measure it, you don't have an AI program. You have an AI expense.",
	},
	{
		slug: "INTEGRATION",
		line: "Your AI isn't failing because the model is wrong. It's failing because your data infrastructure was built for a different decade.",
	},
	{
		slug: "GOVERNANCE",
		line: "No AI policy doesn't mean no AI use. It means AI use you can't see and can't control.",
	},
];

export default function ConceptK() {
	const [time, setTime] = useState("");
	const [headlineIdx, setHeadlineIdx] = useState(0);

	useEffect(() => {
		function tick() {
			const d = new Date();
			setTime(
				d.toLocaleTimeString("en-AU", {
					hour: "2-digit",
					minute: "2-digit",
					second: "2-digit",
					hour12: false,
					timeZone: "Australia/Sydney",
				}),
			);
		}
		tick();
		const t = setInterval(tick, 1000);
		return () => clearInterval(t);
	}, []);

	useEffect(() => {
		const t = setInterval(
			() => setHeadlineIdx((i) => (i + 1) % HEADLINES.length),
			5200,
		);
		return () => clearInterval(t);
	}, []);

	const h = HEADLINES[headlineIdx]!;

	return (
		<div
			style={{
				position: "fixed",
				inset: 0,
				background: PAPER,
				overflow: "auto",
				fontFamily: "'Georgia', 'Times New Roman', serif",
				color: INK,
			}}
		>
			<div style={{ maxWidth: 1060, margin: "0 auto", padding: "0 32px 64px" }}>
				{/* Masthead */}
				<div
					style={{
						borderBottom: `3px solid ${INK}`,
						padding: "16px 0 10px",
						display: "grid",
						gridTemplateColumns: "1fr auto 1fr",
						alignItems: "center",
						gap: 16,
					}}
				>
					<div
						style={{
							fontSize: 9,
							letterSpacing: "0.2em",
							color: MUTED,
							fontFamily: "'Courier New', monospace",
							textTransform: "uppercase",
						}}
					>
						{new Date().toLocaleDateString("en-AU", {
							weekday: "long",
							day: "numeric",
							month: "long",
							year: "numeric",
						})}
					</div>

					<div style={{ textAlign: "center" }}>
						<div
							style={{
								fontFamily: "'Georgia', serif",
								fontSize: 28,
								fontWeight: 700,
								letterSpacing: "-0.02em",
								lineHeight: 1,
							}}
						>
							THE DISPATCH
						</div>
						<div
							style={{
								fontFamily: "'Courier New', monospace",
								fontSize: 8,
								letterSpacing: "0.3em",
								color: MUTED,
								marginTop: 4,
								textTransform: "uppercase",
							}}
						>
							Australian AI Intelligence · Ablative · Vol. I No. 1
						</div>
					</div>

					<div
						style={{
							textAlign: "right",
							fontSize: 9,
							letterSpacing: "0.1em",
							color: MUTED,
							fontFamily: "'Courier New', monospace",
						}}
					>
						<div>SYDNEY {time} AEDT</div>
						<div style={{ marginTop: 3, color: SIGNAL_C, fontWeight: 700 }}>
							AI READINESS: CRITICAL
						</div>
					</div>
				</div>

				{/* Secondary rule */}
				<div
					style={{
						borderBottom: `1px solid ${INK}`,
						padding: "4px 0",
						display: "flex",
						gap: 24,
						fontSize: 8,
						letterSpacing: "0.16em",
						color: MUTED,
						fontFamily: "'Courier New', monospace",
						textTransform: "uppercase",
					}}
				>
					{["Strategy", "Culture", "Technical", "Governance"].map((item) => (
						<span key={item}>{item}</span>
					))}
				</div>

				{/* Main content — 3 column layout */}
				<div
					style={{
						display: "grid",
						gridTemplateColumns: "2fr 1px 1.3fr 1px 1fr",
						gap: "0 0",
						paddingTop: 24,
					}}
				>
					{/* Column 1 — Main story */}
					<div style={{ paddingRight: 24 }}>
						{/* Kicker */}
						<div
							style={{
								fontSize: 8,
								letterSpacing: "0.28em",
								textTransform: "uppercase",
								color: SIGNAL_C,
								fontFamily: "'Courier New', monospace",
								marginBottom: 8,
								fontWeight: 700,
							}}
						>
							{h.slug} · INTELLIGENCE
						</div>

						{/* Headline */}
						<h1
							style={{
								fontFamily: "'Georgia', serif",
								fontSize: "clamp(20px, 2.2vw, 28px)",
								fontWeight: 700,
								lineHeight: 1.2,
								margin: "0 0 16px",
								letterSpacing: "-0.01em",
								transition: "opacity 400ms",
							}}
						>
							{h.line}
						</h1>

						<div
							style={{
								height: 1,
								background: INK,
								marginBottom: 16,
							}}
						/>

						<p
							style={{
								fontSize: 13.5,
								lineHeight: 1.72,
								margin: "0 0 16px",
								fontFamily: "'Georgia', serif",
							}}
						>
							Australian mid-market organisations have entered a phase of AI
							investment that has outpaced their capacity to govern it. The data
							is unambiguous: most organisations cannot measure what AI is
							delivering, cannot move experiments into production, and have
							deployed agentic systems without accountability structures.
						</p>

						<p
							style={{
								fontSize: 13.5,
								lineHeight: 1.72,
								margin: "0 0 16px",
							}}
						>
							This is not a technology problem. Tools exist in abundance. The
							deficiency is structural: organisations have faster inputs into
							unchanged workflows. AI bolted onto an unchanged operating model
							delivers marginal and temporary gains at best, and uncontrolled
							liability at worst.
						</p>

						<p
							style={{
								fontSize: 13.5,
								lineHeight: 1.72,
								margin: 0,
								color: MUTED,
								fontStyle: "italic",
							}}
						>
							Ablative helps organisations close the gap between AI
							experimentation and governed, measurable capability — before the
							gap becomes a board-level crisis.
						</p>

						<div
							style={{
								marginTop: 24,
								padding: "14px 16px",
								borderLeft: `3px solid ${SIGNAL_C}`,
								background: "rgba(0,131,106,0.04)",
							}}
						>
							<div
								style={{
									fontSize: 11,
									fontStyle: "italic",
									fontFamily: "'Georgia', serif",
									lineHeight: 1.6,
									color: INK,
								}}
							>
								"Scale AI. Not complexity."
							</div>
							<div
								style={{
									fontSize: 9,
									color: MUTED,
									marginTop: 6,
									fontFamily: "'Courier New', monospace",
									letterSpacing: "0.1em",
								}}
							>
								ABLATIVE · AI CAPABILITY ADVISORY
							</div>
						</div>
					</div>

					{/* Column rule */}
					<div style={{ background: RULE }} />

					{/* Column 2 — Data */}
					<div style={{ padding: "0 24px" }}>
						<div
							style={{
								fontSize: 8,
								letterSpacing: "0.28em",
								textTransform: "uppercase",
								color: MUTED,
								fontFamily: "'Courier New', monospace",
								marginBottom: 16,
								paddingBottom: 6,
								borderBottom: `1px solid ${RULE}`,
							}}
						>
							Key Statistics · Australian Mid-Market
						</div>

						<div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
							{DATA.map((d) => (
								<div
									key={d.label}
									style={{
										borderBottom: `1px solid ${RULE}`,
										paddingBottom: 14,
									}}
								>
									<div
										style={{
											fontFamily: "'Georgia', serif",
											fontSize: 32,
											fontWeight: 700,
											lineHeight: 1,
											color: d.positive ? SIGNAL_C : ALERT,
											letterSpacing: "-0.02em",
										}}
									>
										{d.value}
									</div>
									<div
										style={{
											fontSize: 11,
											lineHeight: 1.4,
											color: INK,
											margin: "4px 0 4px",
										}}
									>
										{d.label}
									</div>
									<div
										style={{
											fontSize: 8,
											color: MUTED,
											fontFamily: "'Courier New', monospace",
											letterSpacing: "0.08em",
											fontStyle: "italic",
										}}
									>
										{d.source}
									</div>
								</div>
							))}
						</div>
					</div>

					{/* Column rule */}
					<div style={{ background: RULE }} />

					{/* Column 3 — CTA + context */}
					<div style={{ paddingLeft: 24 }}>
						<div
							style={{
								fontSize: 8,
								letterSpacing: "0.28em",
								textTransform: "uppercase",
								color: MUTED,
								fontFamily: "'Courier New', monospace",
								marginBottom: 16,
								paddingBottom: 6,
								borderBottom: `1px solid ${RULE}`,
							}}
						>
							The Ablative Model
						</div>

						{[
							{
								num: "I",
								label: "Readiness",
								desc: "Diagnostic-led assessment. Score your capability across Strategy, Culture, Technical, and Governance.",
							},
							{
								num: "II",
								label: "Implementation",
								desc: "Structured workflow redesign and literacy programs. Evidence-grade, rubric-based, benchmarkable.",
							},
							{
								num: "III",
								label: "Transformation",
								desc: "Repeatable AI capability embedded in people, workflows, and governance. Audit-ready.",
							},
						].map((step) => (
							<div
								key={step.num}
								style={{
									marginBottom: 20,
									paddingBottom: 20,
									borderBottom: `1px solid ${RULE}`,
								}}
							>
								<div
									style={{
										display: "flex",
										alignItems: "baseline",
										gap: 8,
										marginBottom: 6,
									}}
								>
									<span
										style={{
											fontFamily: "'Georgia', serif",
											fontSize: 11,
											color: SIGNAL_C,
											fontWeight: 700,
										}}
									>
										{step.num}.
									</span>
									<span
										style={{
											fontFamily: "'Georgia', serif",
											fontSize: 13,
											fontWeight: 700,
										}}
									>
										{step.label}
									</span>
								</div>
								<p
									style={{
										fontSize: 11,
										lineHeight: 1.6,
										color: MUTED,
										margin: 0,
										fontFamily: "'Georgia', serif",
									}}
								>
									{step.desc}
								</p>
							</div>
						))}

						<div
							style={{
								background: INK,
								padding: "16px",
								borderRadius: 2,
							}}
						>
							<div
								style={{
									fontSize: 9,
									letterSpacing: "0.18em",
									textTransform: "uppercase",
									color: "rgba(250,250,247,0.5)",
									fontFamily: "'Courier New', monospace",
									marginBottom: 10,
								}}
							>
								Request a Diagnostic
							</div>
							<p
								style={{
									fontSize: 11,
									lineHeight: 1.55,
									color: "rgba(250,250,247,0.8)",
									margin: "0 0 12px",
									fontFamily: "'Georgia', serif",
								}}
							>
								A 60–90 minute AI Readiness Assessment. Scored. Benchmarked.
								Actionable.
							</p>
							<button
								type="button"
								style={{
									width: "100%",
									padding: "9px",
									background: SIGNAL_C,
									color: INK,
									border: "none",
									fontSize: 9,
									letterSpacing: "0.18em",
									textTransform: "uppercase",
									fontFamily: "'Courier New', monospace",
									fontWeight: 700,
									cursor: "pointer",
									borderRadius: 2,
								}}
							>
								Apply for Assessment
							</button>
						</div>
					</div>
				</div>

				{/* Footer */}
				<div
					style={{
						borderTop: `2px solid ${INK}`,
						marginTop: 32,
						paddingTop: 12,
						display: "flex",
						justifyContent: "space-between",
						fontSize: 8,
						letterSpacing: "0.12em",
						color: MUTED,
						fontFamily: "'Courier New', monospace",
						textTransform: "uppercase",
					}}
				>
					<div>
						Ablative Pty Ltd · Australian Business · ABN [REDACTED]
					</div>
					<div>
						All statistics sourced from independent research. Available on
						request.
					</div>
				</div>
			</div>
		</div>
	);
}
