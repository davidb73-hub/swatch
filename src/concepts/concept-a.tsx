import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useRef, useState } from "react";

/**
 * Concept A: "Paper"
 *
 * Warm editorial. Light mode. Extreme typographic contrast.
 * The brand lives in the weight — thin and thick coexisting on warm paper.
 * Cursor leaves a subtle magnetic pull on the brand mark.
 *
 * Palette:
 *   Paper:   #f5f0e8
 *   Ink:     #0d0b09
 *   Warm mid: #8a7d6a
 *   Accent:  #b5400f  (a deeper, more refined rust vs Tom's amber)
 */

const PALETTE = {
	paper: "#f5f0e8",
	ink: "#0d0b09",
	mid: "#8a7d6a",
	accent: "#b5400f",
	border: "rgba(13,11,9,0.08)",
};

const NAV_ITEMS = ["Model", "Practice", "Platform", "About"];

const SERVICES = [
	{
		code: "01",
		title: "Strategy",
		desc: "Embedding AI capability into organisational direction.",
	},
	{
		code: "02",
		title: "Culture",
		desc: "Shifting the beliefs and behaviours that make change stick.",
	},
	{
		code: "03",
		title: "Technical",
		desc: "Building the systems and skills that make AI real.",
	},
	{
		code: "04",
		title: "Governance",
		desc: "Creating accountability structures that endure.",
	},
];

// Ink stroke canvas — organic brush marks that build as you scroll
function InkStrokeCanvas({ width, height }: { width: number; height: number }) {
	const canvasRef = useRef<HTMLCanvasElement>(null);
	const raf = useRef<number>(0);
	const t = useRef(0);

	useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas || width === 0) return;
		canvas.width = width;
		canvas.height = height;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;

		// Seed strokes — organic ink paths radiating from the left third
		type Stroke = {
			points: { x: number; y: number }[];
			life: number;
			maxLife: number;
			weight: number;
			alpha: number;
			seed: number;
		};

		const strokes: Stroke[] = [];

		function makeStroke(seed: number): Stroke {
			const startX = width * (0.05 + Math.sin(seed * 17.3) * 0.07);
			const startY = height * (0.15 + ((seed * 0.137) % 0.7));
			const len = 60 + Math.abs(Math.sin(seed * 5.7)) * 120;
			const pts: { x: number; y: number }[] = [];
			for (let i = 0; i < len; i++) {
				const x = startX + i * (1.5 + Math.sin(seed + i * 0.08) * 0.4);
				const y = startY + Math.sin(seed * 2.1 + i * 0.05) * 18 + i * 0.15;
				pts.push({ x, y });
			}
			return {
				points: pts,
				life: 0,
				maxLife: len,
				weight: 0.4 + Math.abs(Math.sin(seed * 3.3)) * 1.2,
				alpha: 0.04 + Math.abs(Math.sin(seed * 7.1)) * 0.06,
				seed,
			};
		}

		// Create initial strokes
		for (let i = 0; i < 38; i++) strokes.push(makeStroke(i));

		function draw() {
			t.current += 0.4;

			for (const stroke of strokes) {
				if (stroke.life < stroke.maxLife) {
					const pt = stroke.points[Math.floor(stroke.life)];
					if (pt) {
						ctx.beginPath();
						ctx.arc(pt.x, pt.y, stroke.weight, 0, Math.PI * 2);
						ctx.fillStyle = `rgba(13,11,9,${stroke.alpha})`;
						ctx.fill();
					}
					stroke.life += 0.7;
				}
			}

			// Once all drawn, slow down
			if (strokes.every((s) => s.life >= s.maxLife)) return;

			raf.current = requestAnimationFrame(draw);
		}

		raf.current = requestAnimationFrame(draw);
		return () => cancelAnimationFrame(raf.current);
	}, [width, height]);

	return (
		<canvas
			ref={canvasRef}
			style={{
				position: "absolute",
				inset: 0,
				width: "100%",
				height: "100%",
				pointerEvents: "none",
				opacity: 0.9,
			}}
		/>
	);
}

// Magnetic brand mark — brand pulls toward cursor slightly
function BrandMark() {
	const mx = useMotionValue(0);
	const my = useMotionValue(0);
	const springX = useSpring(mx, { stiffness: 60, damping: 20 });
	const springY = useSpring(my, { stiffness: 60, damping: 20 });
	const containerRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		function onMouseMove(e: MouseEvent) {
			const el = containerRef.current;
			if (!el) return;
			const rect = el.getBoundingClientRect();
			const cx = rect.left + rect.width / 2;
			const cy = rect.top + rect.height / 2;
			const dx = e.clientX - cx;
			const dy = e.clientY - cy;
			const dist = Math.sqrt(dx * dx + dy * dy);
			const strength = Math.max(0, 1 - dist / 500);
			mx.set(dx * strength * 0.06);
			my.set(dy * strength * 0.06);
		}
		window.addEventListener("mousemove", onMouseMove);
		return () => window.removeEventListener("mousemove", onMouseMove);
	}, [mx, my]);

	return (
		<motion.div
			ref={containerRef}
			style={{ x: springX, y: springY }}
			className="relative"
		>
			<div
				style={{
					fontFamily: "Geist Variable, sans-serif",
					fontWeight: 900,
					fontSize: "clamp(5rem, 14vw, 13rem)",
					lineHeight: 0.88,
					letterSpacing: "-0.04em",
					color: PALETTE.ink,
					userSelect: "none",
				}}
			>
				ablativ
			</div>
		</motion.div>
	);
}

// Animated service row
function ServiceRow({
	code,
	title,
	desc,
	index,
}: {
	code: string;
	title: string;
	desc: string;
	index: number;
}) {
	const [hovered, setHovered] = useState(false);

	return (
		<motion.div
			initial={{ opacity: 0, y: 12 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{
				duration: 0.55,
				delay: 0.7 + index * 0.1,
				ease: [0.2, 0, 0, 1],
			}}
			onHoverStart={() => setHovered(true)}
			onHoverEnd={() => setHovered(false)}
			className="flex items-start gap-6 py-5 cursor-default"
			style={{
				borderTop: `1px solid ${PALETTE.border}`,
			}}
		>
			<span
				style={{
					fontSize: 10,
					fontFamily: "monospace",
					color: PALETTE.mid,
					letterSpacing: "0.1em",
					paddingTop: 3,
					minWidth: 18,
				}}
			>
				{code}
			</span>
			<div className="flex flex-1 items-baseline justify-between gap-8">
				<span
					style={{
						fontWeight: hovered ? 700 : 400,
						fontSize: "clamp(1rem, 2.2vw, 1.5rem)",
						letterSpacing: "-0.02em",
						color: PALETTE.ink,
						transition: "font-weight 0.2s ease, color 0.2s ease",
					}}
				>
					{title}
				</span>
				<motion.span
					animate={{ opacity: hovered ? 1 : 0.4 }}
					transition={{ duration: 0.2 }}
					style={{
						fontSize: "clamp(0.65rem, 1.1vw, 0.85rem)",
						color: PALETTE.mid,
						maxWidth: "40%",
						textAlign: "right",
						lineHeight: 1.5,
					}}
				>
					{desc}
				</motion.span>
			</div>
			<motion.div
				animate={{
					opacity: hovered ? 1 : 0,
					x: hovered ? 0 : -6,
				}}
				transition={{ duration: 0.2 }}
				style={{
					fontSize: 20,
					color: PALETTE.accent,
					lineHeight: 1,
					paddingTop: 2,
				}}
			>
				→
			</motion.div>
		</motion.div>
	);
}

export default function ConceptA() {
	const [dims, setDims] = useState({ w: 0, h: 0 });
	const heroRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const el = heroRef.current;
		if (!el) return;
		const ro = new ResizeObserver(([entry]) => {
			if (entry) {
				setDims({ w: entry.contentRect.width, h: entry.contentRect.height });
			}
		});
		ro.observe(el);
		return () => ro.disconnect();
	}, []);

	return (
		<div
			style={{
				minHeight: "100dvh",
				backgroundColor: PALETTE.paper,
				color: PALETTE.ink,
				fontFamily: "Geist Variable, sans-serif",
				overflowX: "hidden",
			}}
		>
			{/* Nav */}
			<motion.nav
				initial={{ opacity: 0 }}
				animate={{ opacity: 1 }}
				transition={{ duration: 0.7, delay: 0.1 }}
				className="fixed top-0 right-0 z-50 flex items-center gap-8 px-8 py-5"
			>
				{NAV_ITEMS.map((item) => (
					<button
						key={item}
						type="button"
						style={{
							fontSize: 11,
							letterSpacing: "0.08em",
							textTransform: "uppercase",
							color: PALETTE.mid,
							cursor: "pointer",
							transition: "color 0.15s ease",
							background: "none",
							border: "none",
							padding: 0,
							fontFamily: "inherit",
						}}
						onMouseOver={(e) => (e.currentTarget.style.color = PALETTE.ink)}
						onFocus={(e) => (e.currentTarget.style.color = PALETTE.ink)}
						onMouseOut={(e) => (e.currentTarget.style.color = PALETTE.mid)}
						onBlur={(e) => (e.currentTarget.style.color = PALETTE.mid)}
					>
						{item}
					</button>
				))}
			</motion.nav>

			{/* Hero */}
			<div
				ref={heroRef}
				className="relative flex min-h-screen flex-col justify-between overflow-hidden px-8 pt-24 pb-12"
				style={{ minHeight: "100dvh" }}
			>
				{/* Ink strokes behind everything */}
				<InkStrokeCanvas width={dims.w} height={dims.h} />

				{/* Top: brand mark */}
				<div className="relative z-10">
					<motion.p
						initial={{ opacity: 0, y: 6 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.6, delay: 0.2 }}
						style={{
							fontSize: 10,
							letterSpacing: "0.2em",
							textTransform: "uppercase",
							color: PALETTE.accent,
							marginBottom: "1.5rem",
							fontFamily: "monospace",
						}}
					>
						AI Capability Development
					</motion.p>
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.8, delay: 0.3, ease: [0.2, 0, 0, 1] }}
					>
						<BrandMark />
					</motion.div>
				</div>

				{/* Bottom: tagline + services list */}
				<div className="relative z-10">
					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						transition={{ duration: 0.6, delay: 0.6 }}
						className="mb-8 flex items-end justify-between"
					>
						<p
							style={{
								fontWeight: 300,
								fontSize: "clamp(1rem, 2.5vw, 2rem)",
								letterSpacing: "-0.02em",
								lineHeight: 1.3,
								maxWidth: "46ch",
								color: PALETTE.ink,
								opacity: 0.7,
							}}
						>
							We build the capacity for your people
							<br />
							to work with AI — and keep working with it.
						</p>
						<div
							style={{
								fontFamily: "monospace",
								fontSize: 10,
								color: PALETTE.mid,
								letterSpacing: "0.1em",
								textAlign: "right",
								lineHeight: 1.8,
							}}
						>
							<div>Sydney · Melbourne</div>
							<div>est. 2024</div>
						</div>
					</motion.div>

					{/* Services */}
					<div>
						{SERVICES.map((s, i) => (
							<ServiceRow key={s.code} {...s} index={i} />
						))}
						<div style={{ borderTop: `1px solid ${PALETTE.border}` }} />
					</div>
				</div>
			</div>

			{/* Paper texture overlay */}
			<div
				style={{
					position: "fixed",
					inset: 0,
					pointerEvents: "none",
					zIndex: 1,
					backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E")`,
					opacity: 0.6,
					mixBlendMode: "multiply",
				}}
			/>
		</div>
	);
}
