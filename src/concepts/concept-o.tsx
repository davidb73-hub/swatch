import { useEffect, useRef, useState } from "react";

/**
 * Concept O: "The Weight"
 *
 * Fraunces at full scale. One sentence. One number. Nothing else.
 *
 * The hero is a single, slow-building typographic statement — the
 * kind of thing that stops you mid-scroll and makes you read it twice.
 * The stat pulses. The sentence lands. The CTA is small and unhurried.
 *
 * This is the concept that proves you don't need a canvas, a chart,
 * or a particle system to destroy Tom's nebula. Just better words,
 * at the right size, in the right silence.
 *
 * No gimmicks. Just gravity.
 *
 * Palette:
 *   Deep:   #080C11  (darker than abyss — near void)
 *   Signal: #00C8A0  (one teal, used once)
 *   Frost:  #EEE9E0  (warm white — Fraunces reads warmer)
 *   Muted:  rgba(238,233,224,0.35)
 */

const DEEP = "#080C11";
const SIGNAL = "#00C8A0";
const FROST = "#EEE9E0";

// The number that pulses
const STAT = "93";
const STAT_LABEL = "per cent of Australian organisations";
const STAT_END = "cannot measure what their AI investment is delivering.";
const KICKER = "That is not an AI problem. It is a governance problem.";
const SUB =
	"Ablative helps organisations turn AI experimentation into governed, measurable business capability.";

export default function ConceptO() {
	const [phase, setPhase] = useState(0);
	const [statNum, setStatNum] = useState(0);
	const rafRef = useRef(0);
	const startRef = useRef<number | null>(null);

	// Animate stat number up to 93 on mount
	useEffect(() => {
		const DURATION = 1600;
		const TARGET = Number.parseInt(STAT, 10);
		function step(ms: number) {
			if (startRef.current === null) startRef.current = ms;
			const t = Math.min((ms - startRef.current) / DURATION, 1);
			// Ease out expo
			const eased = t === 1 ? 1 : 1 - 2 ** (-10 * t);
			setStatNum(Math.round(eased * TARGET));
			if (t < 1) rafRef.current = requestAnimationFrame(step);
		}
		const delay = setTimeout(() => {
			rafRef.current = requestAnimationFrame(step);
		}, 400);
		return () => {
			clearTimeout(delay);
			cancelAnimationFrame(rafRef.current);
		};
	}, []);

	// Stagger phrase reveal
	useEffect(() => {
		const timings = [600, 1800, 2800, 4000];
		const timers = timings.map((delay, i) =>
			setTimeout(() => setPhase((p) => Math.max(p, i + 1)), delay),
		);
		return () => timers.forEach(clearTimeout);
	}, []);

	return (
		<div
			style={{
				position: "fixed",
				inset: 0,
				background: DEEP,
				display: "flex",
				flexDirection: "column",
				alignItems: "center",
				justifyContent: "center",
				fontFamily: "'Fraunces', Georgia, serif",
				overflow: "hidden",
				padding: "40px",
			}}
		>
			{/* Grain texture — very subtle */}
			<div
				aria-hidden
				style={{
					position: "absolute",
					inset: 0,
					opacity: 0.025,
					backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
					backgroundRepeat: "repeat",
					backgroundSize: "256px 256px",
					pointerEvents: "none",
				}}
			/>

			{/* Nav — top right, barely visible */}
			<nav
				style={{
					position: "absolute",
					top: 28,
					right: 36,
					display: "flex",
					gap: 28,
					opacity: phase >= 4 ? 0.35 : 0,
					transition: "opacity 800ms ease",
				}}
			>
				{["Model", "Practice", "Platform", "About"].map((item) => (
					<span
						key={item}
						style={{
							fontSize: 9,
							letterSpacing: "0.2em",
							textTransform: "uppercase",
							color: FROST,
							fontFamily: "'DM Sans', system-ui, sans-serif",
						}}
					>
						{item}
					</span>
				))}
			</nav>

			{/* Wordmark — top left */}
			<div
				style={{
					position: "absolute",
					top: 28,
					left: 36,
					fontWeight: 300,
					fontStyle: "italic",
					fontSize: 16,
					color: FROST,
					opacity: phase >= 4 ? 0.35 : 0,
					transition: "opacity 800ms ease",
					letterSpacing: "0.02em",
				}}
			>
				/ablativ/
			</div>

			{/* Central statement */}
			<div
				style={{
					maxWidth: 760,
					width: "100%",
					textAlign: "center",
					position: "relative",
					zIndex: 2,
				}}
			>
				{/* The number */}
				<div
					style={{
						display: "flex",
						alignItems: "baseline",
						justifyContent: "center",
						gap: 16,
						marginBottom: 20,
						opacity: phase >= 1 ? 1 : 0,
						transform: phase >= 1 ? "translateY(0)" : "translateY(16px)",
						transition: "opacity 700ms ease, transform 700ms ease",
					}}
				>
					<span
						style={{
							fontSize: "clamp(96px, 15vw, 160px)",
							fontWeight: 300,
							lineHeight: 0.9,
							color: SIGNAL,
							letterSpacing: "-0.04em",
							fontVariantNumeric: "lining-nums",
						}}
					>
						{statNum}%
					</span>
				</div>

				{/* Who */}
				<div
					style={{
						fontSize: "clamp(14px, 1.8vw, 20px)",
						fontWeight: 300,
						color: `rgba(238,233,224,0.55)`,
						letterSpacing: "0.02em",
						lineHeight: 1.3,
						marginBottom: 10,
						opacity: phase >= 1 ? 1 : 0,
						transition: "opacity 600ms ease 300ms",
					}}
				>
					{STAT_LABEL}
				</div>

				{/* The verdict */}
				<div
					style={{
						fontSize: "clamp(18px, 2.8vw, 32px)",
						fontWeight: 300,
						color: FROST,
						lineHeight: 1.25,
						letterSpacing: "-0.01em",
						marginBottom: 36,
						opacity: phase >= 2 ? 1 : 0,
						transform: phase >= 2 ? "translateY(0)" : "translateY(10px)",
						transition: "opacity 700ms ease, transform 700ms ease",
					}}
				>
					{STAT_END}
				</div>

				{/* The reframe */}
				<div
					style={{
						height: 1,
						width: 48,
						background: SIGNAL,
						margin: "0 auto 28px",
						opacity: phase >= 3 ? 0.8 : 0,
						transition: "opacity 600ms ease",
					}}
				/>

				<div
					style={{
						fontSize: "clamp(15px, 2vw, 22px)",
						fontWeight: 300,
						fontStyle: "italic",
						color: `rgba(238,233,224,0.65)`,
						lineHeight: 1.4,
						marginBottom: 40,
						opacity: phase >= 3 ? 1 : 0,
						transform: phase >= 3 ? "translateY(0)" : "translateY(8px)",
						transition: "opacity 700ms ease, transform 700ms ease",
					}}
				>
					{KICKER}
				</div>

				{/* Sub and CTA */}
				<div
					style={{
						opacity: phase >= 4 ? 1 : 0,
						transform: phase >= 4 ? "translateY(0)" : "translateY(8px)",
						transition: "opacity 700ms ease, transform 700ms ease",
						display: "flex",
						flexDirection: "column",
						alignItems: "center",
						gap: 20,
					}}
				>
					<p
						style={{
							fontFamily: "'DM Sans', system-ui, sans-serif",
							fontWeight: 300,
							fontSize: "clamp(12px, 1.3vw, 15px)",
							lineHeight: 1.7,
							color: `rgba(238,233,224,0.45)`,
							maxWidth: 480,
							margin: 0,
							letterSpacing: "0.01em",
						}}
					>
						{SUB}
					</p>

					<div style={{ display: "flex", gap: 14, alignItems: "center" }}>
						<button
							type="button"
							style={{
								fontFamily: "'DM Sans', system-ui, sans-serif",
								fontSize: 9,
								letterSpacing: "0.18em",
								textTransform: "uppercase",
								fontWeight: 600,
								color: DEEP,
								background: SIGNAL,
								border: "none",
								padding: "11px 24px",
								borderRadius: 5,
								cursor: "pointer",
							}}
						>
							Request Diagnostic
						</button>
						<span
							style={{
								fontFamily: "'DM Sans', system-ui, sans-serif",
								fontSize: 8,
								letterSpacing: "0.16em",
								textTransform: "uppercase",
								color: `rgba(238,233,224,0.25)`,
							}}
						>
							60–90 min · scored · delivered in 5 days
						</span>
					</div>
				</div>
			</div>

			{/* Source footnote */}
			<div
				style={{
					position: "absolute",
					bottom: 24,
					left: 36,
					fontFamily: "'DM Sans', system-ui, sans-serif",
					fontSize: 8,
					letterSpacing: "0.1em",
					color: `rgba(238,233,224,0.18)`,
					opacity: phase >= 4 ? 1 : 0,
					transition: "opacity 800ms ease",
				}}
			>
				Source: McKinsey State of AI, 2025 · Australian mid-market · n=1,200+
			</div>
		</div>
	);
}
