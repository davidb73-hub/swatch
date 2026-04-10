import { useEffect, useRef, useState } from "react";

/**
 * Concept L: "The Diagnostic"
 *
 * Show the product. Don't describe it.
 *
 * The hero IS the Ablative AI Readiness Diagnostic interface.
 * An animated score dial rises from 0 → [YOUR SCORE].
 * Four dimension bars fill in with real assessment data.
 * This is what you get when you request a diagnostic.
 *
 * "If you are not sure which side of that line your organisation is on,
 *  that is the answer."
 *
 * Palette: Ablative product UI
 *   Abyss:  #0E2233
 *   Signal: #00C8A0
 *   Depth:  #2563A8
 *   Frost:  #F0F4F7
 *   Sky:    #7AAFC7
 *   Alert:  #E05A3A  (score zones)
 *   Warn:   #D4A43A
 */

const ABYSS = "#0E2233";
const SIGNAL = "#00C8A0";
const DEPTH = "#2563A8";
const FROST = "#F0F4F7";
const SKY = "#7AAFC7";
const ALERT = "#E05A3A";
const WARN = "#D4A43A";

const TARGET_SCORE = 28;
const AFTER_SCORE = 74;

const DIMS = [
	{
		id: "strategy",
		label: "Strategy",
		score: 24,
		afterScore: 71,
		finding: "No AI ownership assigned at executive level. KPIs undefined.",
		color: DEPTH,
	},
	{
		id: "culture",
		label: "Culture",
		score: 31,
		afterScore: 78,
		finding: "Literacy unmeasured. Resistance elevated. Shadow AI active.",
		color: SKY,
	},
	{
		id: "technical",
		label: "Technical",
		score: 18,
		afterScore: 66,
		finding: "Legacy data: 88% blocked. 3 pilots stalled at integration.",
		color: WARN,
	},
	{
		id: "governance",
		label: "Governance",
		score: 22,
		afterScore: 80,
		finding: "Agentic AI deployed without framework. Board exposure: high.",
		color: ALERT,
	},
];

function scoreColor(s: number) {
	if (s >= 70) return SIGNAL;
	if (s >= 45) return WARN;
	return ALERT;
}

function scoreLabel(s: number) {
	if (s >= 70) return "CAPABLE";
	if (s >= 45) return "DEVELOPING";
	return "INTERVENTION REQUIRED";
}

export default function ConceptL() {
	const canvasRef = useRef<HTMLCanvasElement>(null);
	const animRef = useRef(0);
	const [phase, setPhase] = useState<"before" | "after">("before");
	const [animScore, setAnimScore] = useState(0);
	const [dimScores, setDimScores] = useState(DIMS.map(() => 0));
	const [isAnimating, setIsAnimating] = useState(false);
	const startRef = useRef<number | null>(null);
	const targetRef = useRef(TARGET_SCORE);

	// Animate score on mount and on phase toggle
	useEffect(() => {
		startRef.current = null;
		const target = phase === "before" ? TARGET_SCORE : AFTER_SCORE;
		targetRef.current = target;
		setIsAnimating(true);

		const DURATION = 1800;

		function step(ms: number) {
			if (startRef.current === null) startRef.current = ms;
			const elapsed = ms - startRef.current;
			const progress = Math.min(elapsed / DURATION, 1);
			// Ease out cubic
			const eased = 1 - (1 - progress) ** 3;
			const current = Math.round(eased * target);
			setAnimScore(current);
			setDimScores(
				DIMS.map((d) =>
					Math.round(eased * (phase === "before" ? d.score : d.afterScore)),
				),
			);
			if (progress < 1) {
				animRef.current = requestAnimationFrame(step);
			} else {
				setIsAnimating(false);
			}
		}

		animRef.current = requestAnimationFrame(step);
		return () => cancelAnimationFrame(animRef.current);
	}, [phase]);

	// Draw dial on canvas
	useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;

		const SIZE = canvas.offsetWidth;
		canvas.width = SIZE * devicePixelRatio;
		canvas.height = SIZE * devicePixelRatio;
		ctx.scale(devicePixelRatio, devicePixelRatio);

		const cx = SIZE / 2;
		const cy = SIZE / 2 + SIZE * 0.06;
		const R = SIZE * 0.38;
		const START = Math.PI * 0.75; // bottom-left
		const END = Math.PI * 2.25; // bottom-right
		const ARC = END - START;

		ctx.clearRect(0, 0, SIZE, SIZE);

		// Track background
		ctx.beginPath();
		ctx.arc(cx, cy, R, START, END);
		ctx.strokeStyle = "rgba(240,244,247,0.06)";
		ctx.lineWidth = SIZE * 0.06;
		ctx.lineCap = "round";
		ctx.stroke();

		// Zone fills (0-33 alert, 33-66 warn, 66-100 signal)
		const zones = [
			{ from: 0, to: 33, color: ALERT },
			{ from: 33, to: 66, color: WARN },
			{ from: 66, to: 100, color: SIGNAL },
		];
		for (const z of zones) {
			ctx.beginPath();
			ctx.arc(
				cx,
				cy,
				R,
				START + (z.from / 100) * ARC,
				START + (z.to / 100) * ARC,
			);
			ctx.strokeStyle = `${z.color}22`;
			ctx.lineWidth = SIZE * 0.055;
			ctx.lineCap = "butt";
			ctx.stroke();
		}

		// Active arc
		const pct = animScore / 100;
		ctx.beginPath();
		ctx.arc(cx, cy, R, START, START + pct * ARC);
		ctx.strokeStyle = scoreColor(animScore);
		ctx.lineWidth = SIZE * 0.055;
		ctx.lineCap = "round";
		ctx.shadowColor = scoreColor(animScore);
		ctx.shadowBlur = 12;
		ctx.stroke();
		ctx.shadowBlur = 0;

		// Score text
		ctx.fillStyle = FROST;
		ctx.font = `bold ${SIZE * 0.19}px 'Georgia', serif`;
		ctx.textAlign = "center";
		ctx.textBaseline = "middle";
		ctx.fillText(String(animScore), cx, cy - SIZE * 0.02);

		// /100
		ctx.fillStyle = "rgba(122,175,199,0.5)";
		ctx.font = `${SIZE * 0.07}px 'DM Sans', system-ui`;
		ctx.fillText("/100", cx, cy + SIZE * 0.15);

		// Status label
		ctx.fillStyle = scoreColor(animScore);
		ctx.font = `bold ${SIZE * 0.055}px 'Courier New', monospace`;
		ctx.fillText(scoreLabel(animScore), cx, cy - SIZE * 0.22);

		// Tick marks
		for (let i = 0; i <= 10; i++) {
			const angle = START + (i / 10) * ARC;
			const isMajor = i % 5 === 0;
			const r1 = R + SIZE * 0.04;
			const r2 = R + SIZE * (isMajor ? 0.07 : 0.05);
			ctx.beginPath();
			ctx.moveTo(cx + Math.cos(angle) * r1, cy + Math.sin(angle) * r1);
			ctx.lineTo(cx + Math.cos(angle) * r2, cy + Math.sin(angle) * r2);
			ctx.strokeStyle = `rgba(240,244,247,${isMajor ? 0.25 : 0.1})`;
			ctx.lineWidth = isMajor ? 1.5 : 1;
			ctx.stroke();
		}

		// Zone labels
		ctx.fillStyle = "rgba(240,244,247,0.2)";
		ctx.font = `${SIZE * 0.045}px 'Courier New', monospace`;
		ctx.textAlign = "left";
		ctx.fillText("0", cx - R - SIZE * 0.13, cy + SIZE * 0.06);
		ctx.textAlign = "right";
		ctx.fillText("100", cx + R + SIZE * 0.13, cy + SIZE * 0.06);
	}, [animScore]);

	return (
		<div
			style={{
				position: "fixed",
				inset: 0,
				background: ABYSS,
				display: "flex",
				overflow: "hidden",
				fontFamily: "'DM Sans', system-ui, sans-serif",
			}}
		>
			{/* Grid bg */}
			<div
				aria-hidden
				style={{
					position: "absolute",
					inset: 0,
					backgroundImage: `
            linear-gradient(rgba(37,99,168,0.06) 1px, transparent 1px),
            linear-gradient(90deg, rgba(37,99,168,0.06) 1px, transparent 1px)
          `,
					backgroundSize: "80px 80px",
					pointerEvents: "none",
				}}
			/>

			{/* Left panel — context */}
			<div
				style={{
					width: "min(400px, 38%)",
					flexShrink: 0,
					padding: "48px 40px",
					borderRight: "1px solid rgba(214,228,238,0.08)",
					display: "flex",
					flexDirection: "column",
					justifyContent: "space-between",
					position: "relative",
					zIndex: 2,
				}}
			>
				<div>
					<div
						style={{
							fontFamily: "'Fraunces', Georgia, serif",
							fontWeight: 300,
							fontStyle: "italic",
							fontSize: 18,
							color: FROST,
							marginBottom: 48,
							opacity: 0.7,
						}}
					>
						/ablativ/
					</div>

					<div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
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
							AI Readiness Diagnostic
						</span>
					</div>

					<h1
						style={{
							fontFamily: "'Fraunces', Georgia, serif",
							fontWeight: 300,
							fontSize: "clamp(22px, 2.5vw, 32px)",
							color: FROST,
							lineHeight: 1.2,
							margin: "0 0 20px",
							letterSpacing: "-0.01em",
						}}
					>
						This is what
						<br />
						<em style={{ fontStyle: "italic", color: SKY }}>your organisation</em>
						<br />
						looks like to us.
					</h1>

					<p
						style={{
							fontSize: 13,
							lineHeight: 1.7,
							color: SKY,
							margin: "0 0 32px",
						}}
					>
						A 60–90 minute diagnostic scores your organisation across four
						dimensions. The result is a scored, benchmarkable readiness report —
						not a slide deck.
					</p>

					{/* Phase toggle */}
					<div
						style={{
							display: "flex",
							gap: 8,
							marginBottom: 32,
						}}
					>
						<button
							type="button"
							onClick={() => setPhase("before")}
							style={{
								flex: 1,
								padding: "8px 0",
								fontSize: 9,
								letterSpacing: "0.14em",
								textTransform: "uppercase",
								fontWeight: 500,
								color: phase === "before" ? ABYSS : SKY,
								background: phase === "before" ? ALERT : "transparent",
								border: `1px solid ${phase === "before" ? ALERT : "rgba(122,175,199,0.25)"}`,
								borderRadius: 4,
								cursor: "pointer",
								transition: "all 200ms",
							}}
						>
							Before Ablative
						</button>
						<button
							type="button"
							onClick={() => setPhase("after")}
							style={{
								flex: 1,
								padding: "8px 0",
								fontSize: 9,
								letterSpacing: "0.14em",
								textTransform: "uppercase",
								fontWeight: 500,
								color: phase === "after" ? ABYSS : SKY,
								background: phase === "after" ? SIGNAL : "transparent",
								border: `1px solid ${phase === "after" ? SIGNAL : "rgba(122,175,199,0.25)"}`,
								borderRadius: 4,
								cursor: "pointer",
								transition: "all 200ms",
							}}
						>
							After Ablative
						</button>
					</div>
				</div>

				<div>
					<button
						type="button"
						style={{
							width: "100%",
							padding: "12px",
							background: SIGNAL,
							color: ABYSS,
							border: "none",
							fontSize: 10,
							letterSpacing: "0.14em",
							textTransform: "uppercase",
							fontWeight: 700,
							cursor: "pointer",
							borderRadius: 6,
							marginBottom: 12,
						}}
					>
						Request Your Diagnostic
					</button>
					<div
						style={{
							fontSize: 9,
							color: "rgba(122,175,199,0.4)",
							letterSpacing: "0.1em",
							textAlign: "center",
						}}
					>
						Selective waitlist · 60–90 min · Report delivered in 5 days
					</div>
				</div>
			</div>

			{/* Right panel — diagnostic display */}
			<div
				style={{
					flex: 1,
					padding: "32px 40px",
					overflow: "auto",
					position: "relative",
					zIndex: 2,
					display: "flex",
					flexDirection: "column",
					gap: 24,
				}}
			>
				{/* Dial */}
				<div
					style={{
						display: "flex",
						gap: 32,
						alignItems: "flex-start",
					}}
				>
					<canvas
						ref={canvasRef}
						style={{
							width: 180,
							height: 180,
							flexShrink: 0,
						}}
					/>

					{/* Dimension breakdown */}
					<div style={{ flex: 1 }}>
						<div
							style={{
								fontSize: 9,
								letterSpacing: "0.2em",
								textTransform: "uppercase",
								color: "rgba(122,175,199,0.5)",
								marginBottom: 16,
							}}
						>
							Dimension Scores
						</div>
						<div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
							{DIMS.map((dim, i) => {
								const s = dimScores[i] ?? 0;
								const col = scoreColor(s);
								return (
									<div key={dim.id}>
										<div
											style={{
												display: "flex",
												justifyContent: "space-between",
												alignItems: "baseline",
												marginBottom: 5,
											}}
										>
											<span
												style={{
													fontSize: 11,
													color: FROST,
													letterSpacing: "0.04em",
												}}
											>
												{dim.label}
											</span>
											<span
												style={{
													fontSize: 11,
													color: col,
													fontFamily: "'Courier New', monospace",
													fontWeight: 700,
												}}
											>
												{s}/100
											</span>
										</div>
										{/* Bar */}
										<div
											style={{
												height: 4,
												background: "rgba(240,244,247,0.06)",
												borderRadius: 2,
												overflow: "hidden",
											}}
										>
											<div
												style={{
													height: "100%",
													width: `${s}%`,
													background: col,
													borderRadius: 2,
													transition: "width 60ms",
													boxShadow: `0 0 6px ${col}80`,
												}}
											/>
										</div>
									</div>
								);
							})}
						</div>
					</div>
				</div>

				{/* Findings */}
				<div
					style={{
						borderTop: "1px solid rgba(214,228,238,0.08)",
						paddingTop: 20,
					}}
				>
					<div
						style={{
							fontSize: 9,
							letterSpacing: "0.2em",
							textTransform: "uppercase",
							color: "rgba(122,175,199,0.5)",
							marginBottom: 14,
						}}
					>
						Key Findings
					</div>
					<div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
						{DIMS.map((dim) => (
							<div
								key={dim.id}
								style={{
									display: "flex",
									gap: 12,
									alignItems: "flex-start",
									padding: "10px 14px",
									background: "rgba(240,244,247,0.025)",
									borderRadius: 4,
									border: "1px solid rgba(214,228,238,0.07)",
								}}
							>
								<div
									style={{
										width: 6,
										height: 6,
										borderRadius: "50%",
										background: dim.color,
										marginTop: 4,
										flexShrink: 0,
									}}
								/>
								<div>
									<span
										style={{
											fontSize: 9,
											letterSpacing: "0.12em",
											textTransform: "uppercase",
											color: dim.color,
											fontWeight: 600,
											marginRight: 8,
										}}
									>
										{dim.label}
									</span>
									<span style={{ fontSize: 11, color: SKY, lineHeight: 1.5 }}>
										{phase === "before"
											? dim.finding
											: dim.finding
													.replace("undefined", "defined")
													.replace("active", "governed")
													.replace("unmeasured", "74% certified")
													.replace("stalled", "in production")
													.replace("Agentic AI deployed without framework", "Governance framework ratified by board")}
									</span>
								</div>
							</div>
						))}
					</div>
				</div>

				{/* Nav */}
				<nav
					style={{
						display: "flex",
						gap: 24,
						marginTop: "auto",
						opacity: 0.4,
					}}
				>
					{["Model", "Practice", "Platform", "About"].map((item) => (
						<div
							key={item}
							style={{
								fontSize: 9,
								letterSpacing: "0.2em",
								textTransform: "uppercase",
								color: SKY,
							}}
						>
							{item}
						</div>
					))}
				</nav>
			</div>
		</div>
	);
}
