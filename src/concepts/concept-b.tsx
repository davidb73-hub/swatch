import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

/**
 * Concept B: "Void"
 *
 * Deep cold aurora. The opposite of Tom's warm amber nebula.
 * Ice, void, the far side of the colour wheel.
 *
 * Where Tom finds warmth in space, David finds cold clarity.
 *
 * Palette (deliberately anti-amber):
 *   Void:     #020810
 *   Ice:      #00e5ff
 *   Violet:   #7c3aed
 *   Magenta:  #e040fb
 *   Emerald:  #00e676
 *   Cobalt:   #448aff
 */

const VOID = "#020810";
const AURORA_BANDS = [
	{
		color: [0, 229, 255] as [number, number, number],
		baseY: 0.22,
		amp: [0.07, 0.04],
		freq: [0.0012, 0.0028],
		speed: [0.00028, 0.00042],
		phase: [0, 1.2],
	},
	{
		color: [124, 58, 237] as [number, number, number],
		baseY: 0.36,
		amp: [0.09, 0.05],
		freq: [0.0009, 0.002],
		speed: [0.00022, 0.00036],
		phase: [2.1, 0.6],
	},
	{
		color: [224, 64, 251] as [number, number, number],
		baseY: 0.5,
		amp: [0.11, 0.06],
		freq: [0.001, 0.0025],
		speed: [0.0003, 0.00048],
		phase: [1.1, 3.1],
	},
	{
		color: [0, 230, 118] as [number, number, number],
		baseY: 0.64,
		amp: [0.08, 0.035],
		freq: [0.0013, 0.0022],
		speed: [0.00025, 0.0004],
		phase: [3.5, 0.2],
	},
	{
		color: [68, 138, 255] as [number, number, number],
		baseY: 0.76,
		amp: [0.065, 0.04],
		freq: [0.0011, 0.003],
		speed: [0.00032, 0.00044],
		phase: [0.9, 2.4],
	},
];

type Mouse = { x: number; y: number };

function AuroraCanvas() {
	const canvasRef = useRef<HTMLCanvasElement>(null);
	const mouse = useRef<Mouse>({ x: 0.5, y: 0.5 });
	const raf = useRef<number>(0);
	const t = useRef(0);

	useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;

		function resize() {
			canvas.width = window.innerWidth;
			canvas.height = window.innerHeight;
		}
		resize();
		window.addEventListener("resize", resize);

		function onMouseMove(e: MouseEvent) {
			mouse.current = {
				x: e.clientX / window.innerWidth,
				y: e.clientY / window.innerHeight,
			};
		}
		window.addEventListener("mousemove", onMouseMove);

		// Stars — pre-generate
		type Star = {
			x: number;
			y: number;
			r: number;
			alpha: number;
			twinklePhase: number;
			twinkleSpeed: number;
		};
		const stars: Star[] = Array.from({ length: 220 }, () => ({
			x: Math.random(),
			y: Math.random(),
			r: 0.3 + Math.random() * 1.1,
			alpha: 0.15 + Math.random() * 0.55,
			twinklePhase: Math.random() * Math.PI * 2,
			twinkleSpeed: 0.003 + Math.random() * 0.012,
		}));

		function getBandY(
			band: (typeof AURORA_BANDS)[0],
			x: number,
			time: number,
		): number {
			const w = canvas.width;
			const h = canvas.height;
			// Mouse influence: cursor gently warps the aurora toward it
			const mouseInfluence = (mouse.current.y - 0.5) * 0.04;
			return (
				h * (band.baseY + mouseInfluence) +
				h *
					band.amp[0] *
					Math.sin(
						x * band.freq[0] * w + time * band.speed[0] * w + band.phase[0],
					) +
				h *
					band.amp[1] *
					Math.sin(
						x * band.freq[1] * w + time * band.speed[1] * w + band.phase[1],
					)
			);
		}

		function drawBand(band: (typeof AURORA_BANDS)[0], time: number) {
			const w = canvas.width;
			const h = canvas.height;
			const [r, g, b] = band.color;
			const bandHeightFrac = 0.12 + 0.04 * Math.sin(time * 0.0003);
			const bandH = h * bandHeightFrac;

			ctx.save();

			// Build the ribbon path
			ctx.beginPath();
			const steps = Math.ceil(w / 4);
			for (let i = 0; i <= steps; i++) {
				const x = (i / steps) * w;
				const y = getBandY(band, x, time);
				if (i === 0) ctx.moveTo(x, y - bandH);
				else ctx.lineTo(x, y - bandH);
			}
			for (let i = steps; i >= 0; i--) {
				const x = (i / steps) * w;
				const y = getBandY(band, x, time);
				ctx.lineTo(x, y + bandH);
			}
			ctx.closePath();

			// Vertical gradient within the band (bright core, fades at edges)
			const centerY = getBandY(band, w / 2, time);
			const g1 = ctx.createLinearGradient(
				0,
				centerY - bandH,
				0,
				centerY + bandH,
			);
			g1.addColorStop(0, `rgba(${r},${g},${b},0)`);
			g1.addColorStop(0.25, `rgba(${r},${g},${b},0.12)`);
			g1.addColorStop(0.5, `rgba(${r},${g},${b},0.22)`);
			g1.addColorStop(0.75, `rgba(${r},${g},${b},0.12)`);
			g1.addColorStop(1, `rgba(${r},${g},${b},0)`);

			ctx.globalCompositeOperation = "screen";
			ctx.fillStyle = g1;

			// Soft glow
			ctx.shadowBlur = 28;
			ctx.shadowColor = `rgba(${r},${g},${b},0.35)`;
			ctx.fill();

			ctx.shadowBlur = 0;
			ctx.restore();
		}

		function drawStars(time: number) {
			const w = canvas.width;
			const h = canvas.height;
			ctx.save();
			ctx.globalCompositeOperation = "screen";
			for (const star of stars) {
				const twinkle =
					Math.sin(time * star.twinkleSpeed + star.twinklePhase) * 0.3;
				const alpha = Math.max(0, star.alpha + twinkle);
				ctx.beginPath();
				ctx.arc(star.x * w, star.y * h, star.r, 0, Math.PI * 2);
				ctx.fillStyle = `rgba(200,220,255,${alpha})`;
				ctx.fill();
			}
			ctx.restore();
		}

		// Subtle vertical scan line vignette
		function drawVignette() {
			const w = canvas.width;
			const h = canvas.height;
			const grad = ctx.createRadialGradient(
				w / 2,
				h / 2,
				h * 0.1,
				w / 2,
				h / 2,
				h * 0.85,
			);
			grad.addColorStop(0, "rgba(2,8,16,0)");
			grad.addColorStop(1, "rgba(2,8,16,0.7)");
			ctx.fillStyle = grad;
			ctx.fillRect(0, 0, w, h);
		}

		function frame() {
			t.current += 1;
			const w = canvas.width;
			const h = canvas.height;

			// Clear to void
			ctx.fillStyle = VOID;
			ctx.fillRect(0, 0, w, h);

			// Stars
			drawStars(t.current);

			// Aurora bands (back to front)
			ctx.globalCompositeOperation = "source-over";
			for (const band of AURORA_BANDS) {
				drawBand(band, t.current);
			}

			// Vignette on top
			ctx.globalCompositeOperation = "source-over";
			drawVignette();

			raf.current = requestAnimationFrame(frame);
		}

		raf.current = requestAnimationFrame(frame);

		return () => {
			cancelAnimationFrame(raf.current);
			window.removeEventListener("resize", resize);
			window.removeEventListener("mousemove", onMouseMove);
		};
	}, []);

	return (
		<canvas
			ref={canvasRef}
			style={{
				position: "fixed",
				inset: 0,
				width: "100vw",
				height: "100vh",
				display: "block",
			}}
		/>
	);
}

const NAV_ITEMS = ["Model", "Practice", "Platform", "About"];

function FrostedPill({
	children,
	delay = 0,
}: {
	children: React.ReactNode;
	delay?: number;
}) {
	return (
		<motion.div
			initial={{ opacity: 0, y: -8 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.7, delay, ease: [0.2, 0, 0, 1] }}
			style={{
				background: "rgba(2,8,16,0.45)",
				backdropFilter: "blur(16px)",
				border: "1px solid rgba(0,229,255,0.12)",
				borderRadius: 100,
				padding: "6px 14px",
			}}
		>
			{children}
		</motion.div>
	);
}

const DIMENSIONS = [
	{ label: "Strategy", color: "#448aff" },
	{ label: "Culture", color: "#e040fb" },
	{ label: "Technical", color: "#00e676" },
	{ label: "Governance", color: "#7c3aed" },
];

export default function ConceptB() {
	const [tick, setTick] = useState(0);

	// Cycle a soft pulsing indicator
	useEffect(() => {
		const id = setInterval(() => setTick((n) => n + 1), 3000);
		return () => clearInterval(id);
	}, []);

	const activeDim = DIMENSIONS[tick % DIMENSIONS.length];

	return (
		<div
			style={{
				position: "relative",
				width: "100vw",
				height: "100dvh",
				overflow: "hidden",
				fontFamily: "Geist Variable, sans-serif",
				color: "rgba(200,220,255,0.9)",
			}}
		>
			<AuroraCanvas />

			{/* Content layer */}
			<div
				style={{
					position: "relative",
					zIndex: 10,
					width: "100%",
					height: "100%",
					display: "flex",
					flexDirection: "column",
					justifyContent: "space-between",
					padding: "28px 36px",
				}}
			>
				{/* Top nav */}
				<div className="flex items-center justify-between">
					<motion.div
						initial={{ opacity: 0, x: -12 }}
						animate={{ opacity: 1, x: 0 }}
						transition={{ duration: 0.8, delay: 0.2 }}
						style={{
							fontWeight: 600,
							fontSize: 13,
							letterSpacing: "0.12em",
							textTransform: "uppercase",
							color: "rgba(0,229,255,0.9)",
							textShadow: "0 0 16px rgba(0,229,255,0.4)",
						}}
					>
						ablativ
					</motion.div>
					<div className="flex items-center gap-3">
						{NAV_ITEMS.map((item, i) => (
							<FrostedPill key={item} delay={0.15 + i * 0.06}>
								<button
									type="button"
									style={{
										fontSize: 10,
										letterSpacing: "0.1em",
										textTransform: "uppercase",
										color: "rgba(200,220,255,0.55)",
										cursor: "pointer",
										background: "none",
										border: "none",
										padding: 0,
										fontFamily: "inherit",
									}}
									onMouseOver={(e) =>
										(e.currentTarget.style.color = "rgba(200,220,255,0.9)")
									}
									onFocus={(e) =>
										(e.currentTarget.style.color = "rgba(200,220,255,0.9)")
									}
									onMouseOut={(e) =>
										(e.currentTarget.style.color = "rgba(200,220,255,0.55)")
									}
									onBlur={(e) =>
										(e.currentTarget.style.color = "rgba(200,220,255,0.55)")
									}
								>
									{item}
								</button>
							</FrostedPill>
						))}
					</div>
				</div>

				{/* Center: main headline */}
				<div className="flex flex-col items-center text-center">
					<motion.p
						initial={{ opacity: 0, y: 12 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.7, delay: 0.4 }}
						style={{
							fontSize: 10,
							letterSpacing: "0.25em",
							textTransform: "uppercase",
							color: "rgba(0,229,255,0.55)",
							marginBottom: "1.5rem",
							fontFamily: "monospace",
						}}
					>
						AI Capability Development
					</motion.p>

					<motion.h1
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 1, delay: 0.5, ease: [0.2, 0, 0, 1] }}
						style={{
							fontWeight: 200,
							fontSize: "clamp(3.5rem, 8vw, 8rem)",
							letterSpacing: "-0.04em",
							lineHeight: 0.95,
							color: "rgba(210,230,255,0.92)",
							textShadow: "0 0 40px rgba(0,229,255,0.15)",
							marginBottom: "2rem",
						}}
					>
						We build
						<br />
						<span style={{ fontWeight: 700 }}>capability.</span>
					</motion.h1>

					<motion.p
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						transition={{ duration: 0.8, delay: 0.8 }}
						style={{
							fontWeight: 300,
							fontSize: "clamp(0.85rem, 1.5vw, 1.15rem)",
							color: "rgba(150,180,220,0.6)",
							maxWidth: "46ch",
							lineHeight: 1.7,
							letterSpacing: "0.01em",
						}}
					>
						Not training. Not consulting. Not a platform.
						<br />
						The genuine capacity for your people to work with AI — and keep
						working with it.
					</motion.p>
				</div>

				{/* Bottom: dimension indicators */}
				<div className="flex items-end justify-between">
					{/* Dimension pills */}
					<motion.div
						initial={{ opacity: 0, y: 10 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.7, delay: 1.0 }}
						className="flex items-center gap-2"
					>
						{DIMENSIONS.map((dim) => {
							const isActive = activeDim?.label === dim.label;
							return (
								<motion.div
									key={dim.label}
									animate={{
										background: isActive
											? `rgba(${dim.color
													.slice(1)
													.match(/../g)
													?.map((c) => parseInt(c, 16))
													.join(",")},0.2)`
											: "rgba(2,8,16,0.4)",
										borderColor: isActive
											? `${dim.color}50`
											: "rgba(200,220,255,0.08)",
									}}
									transition={{ duration: 0.6 }}
									style={{
										padding: "5px 12px",
										borderRadius: 100,
										border: "1px solid",
										backdropFilter: "blur(8px)",
									}}
								>
									<span
										style={{
											fontSize: 10,
											letterSpacing: "0.08em",
											textTransform: "uppercase",
											color: isActive ? dim.color : "rgba(150,180,220,0.4)",
											transition: "color 0.6s ease",
											fontFamily: "monospace",
										}}
									>
										{dim.label}
									</span>
								</motion.div>
							);
						})}
					</motion.div>

					{/* Location / status */}
					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						transition={{ duration: 0.7, delay: 1.1 }}
						style={{
							fontFamily: "monospace",
							fontSize: 9,
							letterSpacing: "0.12em",
							color: "rgba(150,180,220,0.3)",
							textAlign: "right",
							lineHeight: 1.8,
						}}
					>
						<div>Sydney · Melbourne</div>
						<div>— est. 2024 —</div>
					</motion.div>
				</div>
			</div>
		</div>
	);
}
