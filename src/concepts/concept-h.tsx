import { useState } from "react";

/**
 * Concept H: "The Framework"
 *
 * The brand native concept — using Ablative's actual colour system.
 * Hero: a 2×2 capability matrix. Hover to expand each dimension.
 *
 * This is what the landing page looks like if you apply the brand
 * system with maximum structural confidence. No gimmicks.
 * Just the argument, perfectly proportioned.
 *
 * Palette: actual Ablative system (from brand HTML)
 *   Abyss:  #0E2233
 *   Signal: #00C8A0
 *   Depth:  #2563A8
 *   Frost:  #F0F4F7
 *   Sky:    #7AAFC7
 *   Mist:   #D6E4EE
 */

const ABYSS = "#0E2233";
const SIGNAL = "#00C8A0";
const DEPTH = "#2563A8";
const FROST = "#F0F4F7";
const SKY = "#7AAFC7";
const MIST = "#D6E4EE";

const DIMS = [
	{
		id: "strategy",
		label: "Strategy",
		code: "01",
		color: "#2563A8",
		tagline: "Alignment before automation.",
		body: "Most organisations have purchased AI. Few have decided what it is for. Ablative maps ownership, sequencing, and strategic fit before a single workflow is touched.",
		stat: "61%",
		statLabel: "claim AI is improving efficiency",
		gap: "28%",
		gapLabel: "have moved a pilot to production",
	},
	{
		id: "culture",
		label: "Culture",
		code: "02",
		color: "#00C8A0",
		tagline: "Literacy before change.",
		body: "AI transformation fails at the human layer. Ablative measures baseline literacy, maps resistance, and builds the belief structures that make change permanent.",
		stat: "72%",
		statLabel: "use AI with no organisational policy",
		gap: "—",
		gapLabel: "have measured staff AI literacy",
	},
	{
		id: "technical",
		label: "Technical",
		code: "03",
		color: "#7AAFC7",
		tagline: "Infrastructure before intelligence.",
		body: "88% of organisations struggle to integrate AI with legacy data. Ablative maps the integration landscape before deployment — not after the pilot stalls.",
		stat: "88%",
		statLabel: "face AI integration difficulty",
		gap: "12%",
		gapLabel: "have completed integration",
	},
	{
		id: "governance",
		label: "Governance",
		code: "04",
		color: "#5A7D94",
		tagline: "Accountability before scale.",
		body: "69% of organisations have deployed agentic AI. 22% have governance frameworks. Ablative closes that gap before regulators and boards do it for you.",
		stat: "93%",
		statLabel: "cannot measure AI ROI",
		gap: "22%",
		gapLabel: "have governance frameworks",
	},
];

export default function ConceptH() {
	const [hovered, setHovered] = useState<string | null>(null);

	return (
		<div
			style={{
				position: "fixed",
				inset: 0,
				background: ABYSS,
				display: "flex",
				flexDirection: "column",
				overflow: "auto",
				fontFamily: "'DM Sans', system-ui, sans-serif",
			}}
		>
			{/* Grid background texture */}
			<div
				aria-hidden
				style={{
					position: "fixed",
					inset: 0,
					backgroundImage: `
            linear-gradient(rgba(37,99,168,0.06) 1px, transparent 1px),
            linear-gradient(90deg, rgba(37,99,168,0.06) 1px, transparent 1px)
          `,
					backgroundSize: "80px 80px",
					pointerEvents: "none",
				}}
			/>

			{/* Radial glow */}
			<div
				aria-hidden
				style={{
					position: "fixed",
					top: "30%",
					left: "60%",
					width: 600,
					height: 600,
					borderRadius: "50%",
					background: `radial-gradient(circle, rgba(0,200,160,0.07) 0%, transparent 70%)`,
					pointerEvents: "none",
				}}
			/>

			{/* Nav */}
			<header
				style={{
					position: "relative",
					zIndex: 10,
					padding: "20px 48px",
					display: "flex",
					alignItems: "center",
					justifyContent: "space-between",
					borderBottom: "1px solid rgba(214,228,238,0.08)",
					backdropFilter: "blur(12px)",
					background: "rgba(14,34,51,0.7)",
				}}
			>
				<div
					style={{
						fontSize: 18,
						fontFamily: "'Fraunces', Georgia, serif",
						fontWeight: 300,
						fontStyle: "italic",
						color: FROST,
						letterSpacing: "0.01em",
					}}
				>
					/ablativ/
				</div>
				<nav style={{ display: "flex", gap: 32, alignItems: "center" }}>
					{["Model", "Practice", "Platform", "About"].map((item) => (
						<span
							key={item}
							style={{
								fontSize: 11,
								letterSpacing: "0.12em",
								textTransform: "uppercase",
								color: SKY,
								cursor: "pointer",
								fontWeight: 500,
							}}
						>
							{item}
						</span>
					))}
					<button
						type="button"
						style={{
							fontSize: 11,
							letterSpacing: "0.1em",
							textTransform: "uppercase",
							fontWeight: 500,
							color: ABYSS,
							background: SIGNAL,
							border: "none",
							padding: "8px 18px",
							borderRadius: 6,
							cursor: "pointer",
						}}
					>
						Request Diagnostic
					</button>
				</nav>
			</header>

			{/* Hero */}
			<div
				style={{
					position: "relative",
					zIndex: 5,
					padding: "72px 48px 48px",
					maxWidth: 880,
				}}
			>
				<div
					style={{
						display: "flex",
						alignItems: "center",
						gap: 10,
						marginBottom: 20,
					}}
				>
					<div
						style={{
							width: 28,
							height: 1,
							background: SIGNAL,
						}}
					/>
					<span
						style={{
							fontSize: 10,
							letterSpacing: "0.2em",
							textTransform: "uppercase",
							color: SIGNAL,
							fontWeight: 500,
						}}
					>
						AI Capability Framework
					</span>
				</div>

				<h1
					style={{
						fontFamily: "'Fraunces', Georgia, serif",
						fontWeight: 300,
						fontSize: "clamp(36px, 4.5vw, 60px)",
						lineHeight: 1.1,
						color: FROST,
						margin: 0,
						marginBottom: 20,
						letterSpacing: "-0.01em",
					}}
				>
					Your AI investment
					<br />
					<em style={{ fontStyle: "italic", color: SKY }}>
						does not become capability
					</em>
					<br />
					on its own.
				</h1>

				<p
					style={{
						fontSize: 15,
						lineHeight: 1.7,
						color: SKY,
						maxWidth: 520,
						margin: 0,
						marginBottom: 0,
					}}
				>
					Ablative builds the four conditions that turn AI experimentation into
					governed, measurable business capability. Hover each dimension.
				</p>
			</div>

			{/* 2×2 Matrix */}
			<div
				style={{
					position: "relative",
					zIndex: 5,
					padding: "0 48px 72px",
					display: "grid",
					gridTemplateColumns: "1fr 1fr",
					gap: 2,
					maxWidth: 960,
				}}
			>
				{DIMS.map((dim) => {
					const isHov = hovered === dim.id;
					return (
						<div
							key={dim.id}
							onMouseEnter={() => setHovered(dim.id)}
							onMouseLeave={() => setHovered(null)}
							style={{
								background: isHov
									? "rgba(255,255,255,0.04)"
									: "rgba(255,255,255,0.02)",
								border: `1px solid ${isHov ? `${dim.color}40` : "rgba(214,228,238,0.08)"}`,
								borderRadius: 4,
								padding: "32px 36px",
								cursor: "default",
								transition: "all 240ms ease",
								minHeight: 200,
							}}
						>
							{/* Code + label */}
							<div
								style={{
									display: "flex",
									alignItems: "baseline",
									gap: 12,
									marginBottom: 16,
								}}
							>
								<span
									style={{
										fontSize: 9,
										letterSpacing: "0.18em",
										textTransform: "uppercase",
										color: dim.color,
										fontFamily: "'DM Sans', monospace",
										fontWeight: 500,
									}}
								>
									{dim.code}
								</span>
								<span
									style={{
										fontFamily: "'Fraunces', Georgia, serif",
										fontWeight: 300,
										fontSize: 22,
										color: FROST,
										letterSpacing: "-0.01em",
									}}
								>
									{dim.label}
								</span>
							</div>

							{/* Tagline */}
							<div
								style={{
									fontSize: 12,
									color: dim.color,
									marginBottom: 14,
									fontStyle: "italic",
									fontFamily: "'Fraunces', Georgia, serif",
									fontWeight: 300,
									opacity: isHov ? 1 : 0.7,
									transition: "opacity 200ms",
								}}
							>
								{dim.tagline}
							</div>

							{/* Body — reveal on hover */}
							<div
								style={{
									fontSize: 13,
									lineHeight: 1.65,
									color: SKY,
									maxHeight: isHov ? 200 : 0,
									overflow: "hidden",
									opacity: isHov ? 1 : 0,
									transition: "max-height 300ms ease, opacity 200ms ease",
									marginBottom: isHov ? 20 : 0,
								}}
							>
								{dim.body}
							</div>

							{/* Stats */}
							<div
								style={{
									display: "flex",
									gap: 24,
									marginTop: isHov ? 0 : 8,
								}}
							>
								<div>
									<div
										style={{
											fontFamily: "'Fraunces', Georgia, serif",
											fontWeight: 300,
											fontSize: 28,
											color: isHov ? SIGNAL : FROST,
											lineHeight: 1,
											transition: "color 200ms",
										}}
									>
										{dim.stat}
									</div>
									<div
										style={{
											fontSize: 9,
											letterSpacing: "0.1em",
											textTransform: "uppercase",
											color: `rgba(122,175,199,0.6)`,
											marginTop: 4,
											maxWidth: 110,
											lineHeight: 1.4,
										}}
									>
										{dim.statLabel}
									</div>
								</div>
								{dim.gap !== "—" && (
									<div>
										<div
											style={{
												fontFamily: "'Fraunces', Georgia, serif",
												fontWeight: 300,
												fontSize: 28,
												color: isHov ? "#c0392b" : `rgba(240,244,247,0.4)`,
												lineHeight: 1,
												transition: "color 200ms",
											}}
										>
											{dim.gap}
										</div>
										<div
											style={{
												fontSize: 9,
												letterSpacing: "0.1em",
												textTransform: "uppercase",
												color: `rgba(122,175,199,0.6)`,
												marginTop: 4,
												maxWidth: 110,
												lineHeight: 1.4,
											}}
										>
											{dim.gapLabel}
										</div>
									</div>
								)}
							</div>
						</div>
					);
				})}
			</div>

			{/* Belt — bottom */}
			<div
				style={{
					position: "relative",
					zIndex: 5,
					borderTop: "1px solid rgba(214,228,238,0.08)",
					padding: "20px 48px",
					display: "flex",
					alignItems: "center",
					justifyContent: "space-between",
					background: "rgba(0,0,0,0.2)",
				}}
			>
				<div
					style={{
						fontFamily: "'Fraunces', Georgia, serif",
						fontWeight: 300,
						fontStyle: "italic",
						fontSize: 13,
						color: `rgba(240,244,247,0.3)`,
					}}
				>
					Scale AI. Not complexity.
				</div>
				<div
					style={{
						fontSize: 9,
						letterSpacing: "0.18em",
						textTransform: "uppercase",
						color: `rgba(122,175,199,0.35)`,
					}}
				>
					Ablative · Australian mid-market · 2026
				</div>
			</div>
		</div>
	);
}
