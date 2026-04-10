import { useState } from "react";

/**
 * Concept J: "The Brief"
 *
 * A confidential board briefing document. Redacted.
 *
 * The hero is a classified AI readiness report — but everything
 * meaningful is blacked out. Hover to declassify each section.
 * The act of revealing IS the Ablative diagnostic process.
 *
 * "Most of what is happening in Australian AI is classified as failure.
 *  Not secret. Just unmeasured." — Ablative
 *
 * Palette: institutional document
 *   Paper: #F5F5F0  (slightly warm off-white)
 *   Ink:   #1A1A18  (near-black, warm)
 *   Red:   #B01010  (classification stamp)
 *   Teal:  #00836A  (revealed text accent)
 *   Muted: #888880
 */

const PAPER = "#F5F5F0";
const INK = "#1A1A18";
const RED = "#B01010";
const TEAL = "#00836A";
const MUTED = "#888880";

interface Section {
	id: string;
	classification: string;
	heading: string;
	redacted: string; // shown when hidden
	revealed: string; // shown when declassified
	accentRevealed?: boolean;
}

const SECTIONS: Section[] = [
	{
		id: "exec-summary",
		classification: "BOARD RESTRICTED",
		heading: "Executive Summary",
		redacted:
			"████████ █████████ ██████ ████████████████ ███ ████████ ██████ AI ████ ██████████ ███████ ██████████████ ████ ██████ █████████████████████ ██████ ███████████████.",
		revealed:
			"Australian mid-market organisations have invested substantially in AI tooling, pilots, and advisory services. In the majority of cases, this investment has not produced governed, measurable capability. The organisation cannot demonstrate ROI. It cannot demonstrate governance. It is experimenting.",
	},
	{
		id: "finding-1",
		classification: "CONFIDENTIAL",
		heading: "Finding 1 — ROI Measurement",
		redacted: "██ ██████████ █████████████████ ██████ █████ █████████████ ██████ ████████ █████████ ████ ███████.",
		revealed:
			"93% of organisations cannot measure AI ROI. The investment exists on the balance sheet. The return does not. This is not a technology problem. It is a measurement framework problem.",
		accentRevealed: true,
	},
	{
		id: "finding-2",
		classification: "CONFIDENTIAL",
		heading: "Finding 2 — Pilot Conversion",
		redacted: "████ ████████ ██████████ ███████ █████ ██ ████████████ ████████████████████.",
		revealed:
			"28% of AI pilots reach production. The remaining 72% stall at the boundary between controlled experiment and operational workflow. The boundary is structural, not technical.",
		accentRevealed: true,
	},
	{
		id: "finding-3",
		classification: "SENSITIVE",
		heading: "Finding 3 — Governance Exposure",
		redacted: "█████████ ██████████████ ███ ██████ ███████████████ ████████ █████ ██████████.",
		revealed:
			"69% of organisations have deployed agentic AI systems. 22% have governance frameworks in place. The exposed 47% is not a rounding error. It is a board liability.",
		accentRevealed: true,
	},
	{
		id: "finding-4",
		classification: "SENSITIVE",
		heading: "Finding 4 — Integration Infrastructure",
		redacted: "██████ ████████ ████ ██████████ ███████ ██████████████ ███ █████████████████ █████████.",
		revealed:
			"88% of organisations cite legacy data infrastructure as a primary integration blocker. AI tools have been purchased. The infrastructure required to make them useful has not been built.",
	},
	{
		id: "recommendation",
		classification: "FOR BOARD REVIEW",
		heading: "Recommendation",
		redacted: "████████████████████ ██████████ ██████████ ███████ ████████████ ██████████████ ████ ████████████████████████████████████████████████.",
		revealed:
			"Ablative recommends a structured readiness diagnostic before any further AI investment. Literacy before automation. Workflow redesign before tooling. Governance before scale. The sequence is not optional.",
		accentRevealed: true,
	},
];

export default function ConceptJ() {
	const [revealed, setRevealed] = useState<Set<string>>(new Set());
	const [allRevealed, setAllRevealed] = useState(false);

	function toggle(id: string) {
		setRevealed((prev) => {
			const next = new Set(prev);
			if (next.has(id)) next.delete(id);
			else next.add(id);
			return next;
		});
	}

	function revealAll() {
		setRevealed(new Set(SECTIONS.map((s) => s.id)));
		setAllRevealed(true);
	}

	return (
		<div
			style={{
				position: "fixed",
				inset: 0,
				background: PAPER,
				overflow: "auto",
				fontFamily: "'Courier New', Courier, monospace",
				color: INK,
			}}
		>
			<div style={{ maxWidth: 720, margin: "0 auto", padding: "52px 40px 80px" }}>
				{/* Document header */}
				<div
					style={{
						borderBottom: `2px solid ${INK}`,
						paddingBottom: 20,
						marginBottom: 32,
					}}
				>
					{/* Classification stamp — top */}
					<div
						style={{
							border: `2px solid ${RED}`,
							color: RED,
							padding: "4px 14px",
							display: "inline-block",
							fontSize: 9,
							letterSpacing: "0.28em",
							marginBottom: 24,
							fontWeight: 700,
						}}
					>
						CONFIDENTIAL — FOR AUTHORISED REVIEW ONLY
					</div>

					<div
						style={{
							display: "flex",
							justifyContent: "space-between",
							alignItems: "flex-start",
							marginBottom: 16,
						}}
					>
						<div>
							<div
								style={{
									fontSize: 9,
									letterSpacing: "0.2em",
									color: MUTED,
									marginBottom: 8,
								}}
							>
								DOCUMENT REF: ABL-2026-001 · CLASSIFICATION: BOARD RESTRICTED
							</div>
							<div
								style={{
									fontSize: 26,
									fontWeight: 700,
									letterSpacing: "-0.01em",
									lineHeight: 1.15,
									fontFamily: "'Courier New', monospace",
								}}
							>
								AI Readiness Assessment
								<br />
								<span style={{ fontWeight: 400, fontSize: 18, color: MUTED }}>
									[ORGANISATION NAME REDACTED]
								</span>
							</div>
						</div>
						<div
							style={{
								textAlign: "right",
								fontSize: 10,
								color: MUTED,
								lineHeight: 1.7,
							}}
						>
							<div>Prepared by: Ablative</div>
							<div>Date: Q1 2026</div>
							<div>Pages: [REDACTED]</div>
							<div>
								Score:{" "}
								<span
									style={{
										color: allRevealed ? RED : INK,
										fontWeight: 700,
										transition: "color 200ms",
									}}
								>
									{allRevealed ? "28/100" : "[REDACTED]"}
								</span>
							</div>
						</div>
					</div>

					{/* Horizontal rule */}
					<div
						style={{
							height: 1,
							background: `rgba(26,26,24,0.2)`,
							marginTop: 16,
						}}
					/>
				</div>

				{/* Sections */}
				<div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
					{SECTIONS.map((section) => {
						const isRev = revealed.has(section.id);
						return (
							<div
								key={section.id}
								onClick={() => toggle(section.id)}
								style={{
									cursor: "pointer",
									borderLeft: `3px solid ${isRev ? TEAL : "rgba(26,26,24,0.2)"}`,
									paddingLeft: 20,
									transition: "border-color 200ms",
								}}
							>
								{/* Section heading row */}
								<div
									style={{
										display: "flex",
										alignItems: "baseline",
										gap: 12,
										marginBottom: 10,
									}}
								>
									<span
										style={{
											fontSize: 8,
											letterSpacing: "0.2em",
											color: isRev ? TEAL : RED,
											border: `1px solid ${isRev ? TEAL : RED}`,
											padding: "2px 6px",
											flexShrink: 0,
											transition: "color 200ms, border-color 200ms",
										}}
									>
										{isRev ? "DECLASSIFIED" : section.classification}
									</span>
									<span
										style={{
											fontSize: 13,
											fontWeight: 700,
											letterSpacing: "0.04em",
											color: INK,
										}}
									>
										{section.heading}
									</span>
								</div>

								{/* Body */}
								<div
									style={{
										fontSize: 13,
										lineHeight: 1.7,
										color: isRev
											? section.accentRevealed
												? TEAL
												: INK
											: "rgba(26,26,24,0.65)",
										transition: "color 300ms",
										letterSpacing: isRev ? "0" : "0.02em",
									}}
								>
									{isRev ? section.revealed : section.redacted}
								</div>

								{!isRev && (
									<div
										style={{
											fontSize: 8,
											letterSpacing: "0.18em",
											color: MUTED,
											marginTop: 8,
											textTransform: "uppercase",
										}}
									>
										click to declassify
									</div>
								)}
							</div>
						);
					})}
				</div>

				{/* Footer actions */}
				<div
					style={{
						marginTop: 48,
						borderTop: `1px solid rgba(26,26,24,0.15)`,
						paddingTop: 28,
						display: "flex",
						alignItems: "center",
						justifyContent: "space-between",
					}}
				>
					<button
						type="button"
						onClick={revealAll}
						style={{
							fontSize: 9,
							letterSpacing: "0.2em",
							textTransform: "uppercase",
							color: allRevealed ? MUTED : RED,
							background: "none",
							border: `1px solid ${allRevealed ? MUTED : RED}`,
							padding: "8px 18px",
							cursor: allRevealed ? "default" : "pointer",
							fontFamily: "'Courier New', monospace",
							transition: "color 200ms, border-color 200ms",
						}}
					>
						{allRevealed ? "All sections declassified" : "Declassify all sections"}
					</button>

					<div
						style={{
							textAlign: "right",
							fontSize: 9,
							letterSpacing: "0.12em",
							color: MUTED,
							lineHeight: 1.7,
						}}
					>
						<div style={{ fontStyle: "italic", fontFamily: "Georgia, serif" }}>
							/ablativ/
						</div>
						<div>ablative.com.au · Scale AI. Not complexity.</div>
					</div>
				</div>

				{/* Bottom nav */}
				<div
					style={{
						marginTop: 36,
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
