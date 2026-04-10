import { useState } from "react";

/**
 * Concept E: "The Ledger"
 *
 * Double-entry accounting. Light mode. Swiss precision.
 *
 * The Australian AI spend problem — made visible as a balance sheet.
 * Left: what organisations have invested.
 * Right: what they have to show for it.
 * The imbalance is the Ablative proposition.
 *
 * Palette:
 *   Paper:   #faf9f6  (warm off-white, aged ledger)
 *   Ink:     #1a1714  (near-black, warm)
 *   Rule:    #d4cfc7  (thin ledger lines)
 *   Deficit: #c0392b  (single red — debit indicators)
 *   Credit:  #2563a8  (single blue — credit indicators)
 *   Muted:   #8a8278
 */

const PAPER = "#faf9f6";
const INK = "#1a1714";
const RULE = "#d4cfc7";
const DEFICIT = "#c0392b";
const CREDIT = "#2563a8";
const MUTED = "#8a8278";

type Side = "debit" | "credit";

interface LedgerEntry {
	code: string;
	description: string;
	side: Side;
	amount: string;
	note: string;
	reveal?: boolean; // credit-side entries reveal on hover
}

const ENTRIES: LedgerEntry[] = [
	// Debits — what organisations have spent
	{
		code: "A001",
		description: "AI tool licences (avg. 14 per organisation)",
		side: "debit",
		amount: "$284,000",
		note: "per annum",
	},
	{
		code: "A002",
		description: "Pilot programs initiated",
		side: "debit",
		amount: "3.7",
		note: "average per org",
	},
	{
		code: "A003",
		description: "Workshops & training delivered",
		side: "debit",
		amount: "17",
		note: "sessions avg",
	},
	{
		code: "A004",
		description: "Strategy consultants engaged",
		side: "debit",
		amount: "$140,000",
		note: "advisory fees",
	},
	{
		code: "A005",
		description: "Leadership time allocated",
		side: "debit",
		amount: "22%",
		note: "quarterly capacity",
	},
	{
		code: "A006",
		description: "Board presentations delivered",
		side: "debit",
		amount: "6",
		note: "per year avg",
	},
	// Credits — what they have
	{
		code: "B001",
		description: "Organisations with measurable AI ROI",
		side: "credit",
		amount: "7%",
		note: "of total investment",
		reveal: true,
	},
	{
		code: "B002",
		description: "Pilots reaching production",
		side: "credit",
		amount: "28%",
		note: "of pilots started",
		reveal: true,
	},
	{
		code: "B003",
		description: "Governance frameworks in place",
		side: "credit",
		amount: "31%",
		note: "of AI-active orgs",
		reveal: true,
	},
	{
		code: "B004",
		description: "AI integration complete",
		side: "credit",
		amount: "12%",
		note: "of attempted",
		reveal: true,
	},
	{
		code: "B005",
		description: "Documented workflow redesign",
		side: "credit",
		amount: "19%",
		note: "of orgs",
		reveal: true,
	},
	{
		code: "B006",
		description: "Repeatable AI capability",
		side: "credit",
		amount: "—",
		note: "not measured",
		reveal: true,
	},
];

const debits = ENTRIES.filter((e) => e.side === "debit");
const credits = ENTRIES.filter((e) => e.side === "credit");

export default function ConceptE() {
	const [hoveredRow, setHoveredRow] = useState<number | null>(null);
	const [revealAll, setRevealAll] = useState(false);

	return (
		<div
			style={{
				position: "fixed",
				inset: 0,
				background: PAPER,
				overflow: "auto",
				display: "flex",
				flexDirection: "column",
				alignItems: "center",
				justifyContent: "center",
				fontFamily: "'Georgia', 'Times New Roman', serif",
				color: INK,
			}}
		>
			<div style={{ width: "min(900px, 96vw)", padding: "40px 0 60px" }}>
				{/* Header */}
				<div
					style={{
						borderBottom: `2px solid ${INK}`,
						paddingBottom: 18,
						marginBottom: 28,
						display: "flex",
						alignItems: "flex-end",
						justifyContent: "space-between",
					}}
				>
					<div>
						<div
							style={{
								fontSize: 9,
								letterSpacing: "0.24em",
								textTransform: "uppercase",
								color: MUTED,
								fontFamily: "'Courier New', monospace",
								marginBottom: 6,
							}}
						>
							ABLATIVE · GENERAL LEDGER · AUSTRALIAN MID-MARKET AI ADOPTION
						</div>
						<div
							style={{
								fontSize: 32,
								fontWeight: 700,
								letterSpacing: "-0.02em",
								lineHeight: 1,
							}}
						>
							Statement of AI Capability
						</div>
						<div
							style={{
								fontSize: 13,
								color: MUTED,
								marginTop: 5,
								fontStyle: "italic",
							}}
						>
							Period: FY2025–2026 · Basis: Australian mid-market (200–1,500 employees)
						</div>
					</div>
					<div
						style={{
							fontSize: 22,
							letterSpacing: "0.04em",
							fontStyle: "italic",
							color: INK,
							opacity: 0.55,
						}}
					>
						/ablativ/
					</div>
				</div>

				{/* Column headers */}
				<div
					style={{
						display: "grid",
						gridTemplateColumns: "48px 1fr 80px 80px",
						gap: "0 16px",
						paddingBottom: 8,
						borderBottom: `1px solid ${INK}`,
						marginBottom: 0,
					}}
				>
					{[
						{ label: "REF", align: "left" as const },
						{ label: "DESCRIPTION", align: "left" as const },
						{ label: "DEBIT", align: "right" as const },
						{ label: "CREDIT", align: "right" as const },
					].map(({ label, align }) => (
						<div
							key={label}
							style={{
								fontSize: 8,
								letterSpacing: "0.2em",
								textTransform: "uppercase",
								color: MUTED,
								fontFamily: "'Courier New', monospace",
								textAlign: align,
							}}
						>
							{label}
						</div>
					))}
				</div>

				{/* Rows */}
				{Array.from({ length: Math.max(debits.length, credits.length) }, (_, i) => {
					const d = debits[i];
					const c = credits[i];
					const isHovered = hoveredRow === i;
					return (
						<div
							key={i}
							onMouseEnter={() => setHoveredRow(i)}
							onMouseLeave={() => setHoveredRow(null)}
							style={{
								display: "grid",
								gridTemplateColumns: "48px 1fr 80px 80px",
								gap: "0 16px",
								borderBottom: `1px solid ${RULE}`,
								padding: "10px 0",
								background: isHovered ? "rgba(26,23,20,0.03)" : "transparent",
								transition: "background 120ms",
								cursor: "default",
							}}
						>
							{/* Codes stacked */}
							<div
								style={{
									fontFamily: "'Courier New', monospace",
									fontSize: 8,
									color: MUTED,
									display: "flex",
									flexDirection: "column",
									justifyContent: "center",
									gap: 3,
								}}
							>
								{d && <span>{d.code}</span>}
								{c && (
									<span style={{ color: CREDIT, opacity: 0.7 }}>{c.code}</span>
								)}
							</div>

							{/* Descriptions stacked */}
							<div
								style={{
									display: "flex",
									flexDirection: "column",
									gap: 3,
									justifyContent: "center",
								}}
							>
								{d && (
									<div>
										<span style={{ fontSize: 12, color: INK }}>{d.description}</span>
										<span
											style={{
												marginLeft: 6,
												fontSize: 9,
												color: MUTED,
												fontStyle: "italic",
											}}
										>
											{d.note}
										</span>
									</div>
								)}
								{c && (
									<div>
										<span
											style={{
												fontSize: 12,
												color: revealAll || isHovered ? INK : MUTED,
												transition: "color 200ms",
											}}
										>
											{c.description}
										</span>
										<span
											style={{
												marginLeft: 6,
												fontSize: 9,
												color: MUTED,
												fontStyle: "italic",
											}}
										>
											{c.note}
										</span>
									</div>
								)}
							</div>

							{/* Debit amount */}
							<div
								style={{
									textAlign: "right",
									fontFamily: "'Courier New', monospace",
									fontSize: 12,
									color: DEFICIT,
									display: "flex",
									flexDirection: "column",
									gap: 3,
									justifyContent: "center",
								}}
							>
								{d && <span>{d.amount}</span>}
								{c && <span style={{ opacity: 0 }}>—</span>}
							</div>

							{/* Credit amount */}
							<div
								style={{
									textAlign: "right",
									fontFamily: "'Courier New', monospace",
									fontSize: 12,
									color: CREDIT,
									display: "flex",
									flexDirection: "column",
									gap: 3,
									justifyContent: "center",
								}}
							>
								{d && <span style={{ opacity: 0 }}>—</span>}
								{c && (
									<span
										style={{
											opacity: revealAll || isHovered ? 1 : 0.2,
											transition: "opacity 200ms",
										}}
									>
										{c.amount}
									</span>
								)}
							</div>
						</div>
					);
				})}

				{/* Totals row */}
				<div
					style={{
						display: "grid",
						gridTemplateColumns: "48px 1fr 80px 80px",
						gap: "0 16px",
						borderTop: `2px solid ${INK}`,
						borderBottom: `1px solid ${INK}`,
						padding: "14px 0",
						marginTop: 2,
					}}
				>
					<div />
					<div
						style={{
							fontSize: 10,
							letterSpacing: "0.16em",
							textTransform: "uppercase",
							fontFamily: "'Courier New', monospace",
							color: MUTED,
						}}
					>
						TOTALS
					</div>
					<div
						style={{
							textAlign: "right",
							fontFamily: "'Courier New', monospace",
							fontSize: 14,
							fontWeight: 700,
							color: DEFICIT,
						}}
					>
						SUBSTANTIAL
					</div>
					<div
						style={{
							textAlign: "right",
							fontFamily: "'Courier New', monospace",
							fontSize: 14,
							fontWeight: 700,
							color: CREDIT,
						}}
					>
						INSUFFICIENT
					</div>
				</div>

				{/* Balance / verdict */}
				<div
					style={{
						display: "grid",
						gridTemplateColumns: "48px 1fr 80px 80px",
						gap: "0 16px",
						borderBottom: `3px double ${INK}`,
						padding: "16px 0",
					}}
				>
					<div />
					<div style={{ fontSize: 14, fontStyle: "italic", color: INK }}>
						<strong>The ledger is unbalanced.</strong>
						<span style={{ color: MUTED, marginLeft: 8 }}>
							Investment has not produced governed capability.
						</span>
					</div>
					<div />
					<div />
				</div>

				{/* Footer — narrative */}
				<div
					style={{
						marginTop: 36,
						display: "flex",
						gap: 40,
						alignItems: "flex-start",
					}}
				>
					<div style={{ flex: 1 }}>
						<div
							style={{
								fontSize: 9,
								letterSpacing: "0.18em",
								textTransform: "uppercase",
								color: MUTED,
								fontFamily: "'Courier New', monospace",
								marginBottom: 8,
							}}
						>
							AUDITOR'S NOTE
						</div>
						<div
							style={{ fontSize: 12, lineHeight: 1.7, color: INK, maxWidth: 420 }}
						>
							Australian mid-market organisations have invested substantially in AI
							tooling, pilots, and workshops. The credit column remains underfunded
							because investment has preceded governance. Ablative corrects the
							sequence: readiness before implementation, governance before scale.
						</div>
					</div>

					<div style={{ flexShrink: 0 }}>
						<button
							type="button"
							onClick={() => setRevealAll((v) => !v)}
							style={{
								fontSize: 9,
								letterSpacing: "0.2em",
								textTransform: "uppercase",
								fontFamily: "'Courier New', monospace",
								color: CREDIT,
								background: "none",
								border: `1px solid ${CREDIT}`,
								padding: "8px 16px",
								cursor: "pointer",
								opacity: 0.75,
							}}
						>
							{revealAll ? "COLLAPSE CREDIT" : "REVEAL CREDIT ENTRIES"}
						</button>
					</div>
				</div>

				{/* Nav */}
				<div
					style={{
						marginTop: 48,
						borderTop: `1px solid ${RULE}`,
						paddingTop: 20,
						display: "flex",
						gap: 32,
					}}
				>
					{["Model", "Practice", "Platform", "About"].map((item) => (
						<div
							key={item}
							style={{
								fontSize: 9,
								letterSpacing: "0.2em",
								textTransform: "uppercase",
								color: MUTED,
								fontFamily: "'Courier New', monospace",
							}}
						>
							{item}
						</div>
					))}
				</div>
			</div>
		</div>
	);
}
