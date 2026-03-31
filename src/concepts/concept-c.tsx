import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useState } from "react";

/**
 * Concept C: "Chromatic"
 *
 * Prismatic, bold, saturated geometry. Almost brutalist but refined.
 * Like a high-fashion editorial shoot for a consulting firm.
 * Colour is used as structure, not decoration.
 *
 * Where Tom whispers in a star field,
 * Concept C announces itself.
 *
 * Palette:
 *   Void:    #08040c
 *   Prism 1: #ff1744  (electric red)
 *   Prism 2: #00e5ff  (ice cyan)
 *   Prism 3: #76ff03  (acid green)
 *   Prism 4: #ffea00  (pure yellow)
 *   White:   #f0eeff
 */

const BG = "#08040c";
const WHITE = "#f0eeff";

const PRISM_COLORS = [
	{ hex: "#ff1744", label: "Strategy" },
	{ hex: "#00e5ff", label: "Culture" },
	{ hex: "#76ff03", label: "Technical" },
	{ hex: "#ffea00", label: "Governance" },
];

// RGB-split distortion text effect
function ChromaticText({
	children,
	style,
	splitAmt = 3,
}: {
	children: string;
	style?: React.CSSProperties;
	splitAmt?: number;
}) {
	const [hovered, setHovered] = useState(false);
	const amt = hovered ? splitAmt * 2.5 : splitAmt;

	return (
		// biome-ignore lint/a11y/noStaticElementInteractions: visual-only hover effect
		<div
			onMouseEnter={() => setHovered(true)}
			onMouseLeave={() => setHovered(false)}
			style={{ position: "relative", display: "inline-block", ...style }}
		>
			{/* Red channel */}
			<span
				aria-hidden
				style={{
					position: "absolute",
					inset: 0,
					color: "rgba(255,23,68,0.7)",
					transform: `translateX(-${amt}px)`,
					transition: "transform 0.15s ease, opacity 0.15s ease",
					mixBlendMode: "screen",
					pointerEvents: "none",
					clipPath: "inset(0 0 50% 0)",
				}}
			>
				{children}
			</span>
			{/* Cyan channel */}
			<span
				aria-hidden
				style={{
					position: "absolute",
					inset: 0,
					color: "rgba(0,229,255,0.7)",
					transform: `translateX(${amt}px)`,
					transition: "transform 0.15s ease",
					mixBlendMode: "screen",
					pointerEvents: "none",
					clipPath: "inset(50% 0 0 0)",
				}}
			>
				{children}
			</span>
			{/* Base */}
			<span style={{ position: "relative" }}>{children}</span>
		</div>
	);
}

// Cursor-following prism lens
function PrismLens() {
	const mx = useMotionValue(-999);
	const my = useMotionValue(-999);
	const springX = useSpring(mx, { stiffness: 120, damping: 18 });
	const springY = useSpring(my, { stiffness: 120, damping: 18 });
	const [colorIdx, setColorIdx] = useState(0);

	useEffect(() => {
		function onMove(e: MouseEvent) {
			mx.set(e.clientX);
			my.set(e.clientY);
		}
		window.addEventListener("mousemove", onMove);
		return () => window.removeEventListener("mousemove", onMove);
	}, [mx, my]);

	useEffect(() => {
		const id = setInterval(
			() => setColorIdx((n) => (n + 1) % PRISM_COLORS.length),
			2400,
		);
		return () => clearInterval(id);
	}, []);

	const color = PRISM_COLORS[colorIdx]?.hex ?? PRISM_COLORS[0].hex;

	return (
		<motion.div
			style={{
				position: "fixed",
				x: springX,
				y: springY,
				translateX: "-50%",
				translateY: "-50%",
				pointerEvents: "none",
				zIndex: 5,
			}}
		>
			{/* Outer soft halo */}
			<motion.div
				animate={{
					background: `radial-gradient(circle, ${color}18 0%, transparent 70%)`,
				}}
				transition={{ duration: 0.8 }}
				style={{
					position: "absolute",
					width: 240,
					height: 240,
					borderRadius: "50%",
					transform: "translate(-50%, -50%)",
					top: 0,
					left: 0,
				}}
			/>
			{/* Inner sharp circle */}
			<motion.div
				animate={{
					borderColor: `${color}60`,
					boxShadow: `0 0 0 1px ${color}20, 0 0 12px ${color}30`,
				}}
				transition={{ duration: 0.8 }}
				style={{
					position: "absolute",
					width: 32,
					height: 32,
					borderRadius: "50%",
					border: "1px solid",
					transform: "translate(-50%, -50%)",
					top: 0,
					left: 0,
					backdropFilter: "blur(0px)",
				}}
			/>
		</motion.div>
	);
}

// Geometric accent shapes
function GeometricAccents() {
	return (
		<div
			style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 2 }}
		>
			{/* Top-left corner bracket */}
			<motion.div
				initial={{ opacity: 0, scale: 0.8 }}
				animate={{ opacity: 1, scale: 1 }}
				transition={{ duration: 0.8, delay: 0.3 }}
				style={{
					position: "absolute",
					top: 32,
					left: 32,
					width: 40,
					height: 40,
					borderTop: "1.5px solid rgba(255,23,68,0.6)",
					borderLeft: "1.5px solid rgba(255,23,68,0.6)",
				}}
			/>
			{/* Top-right corner bracket */}
			<motion.div
				initial={{ opacity: 0, scale: 0.8 }}
				animate={{ opacity: 1, scale: 1 }}
				transition={{ duration: 0.8, delay: 0.4 }}
				style={{
					position: "absolute",
					top: 32,
					right: 32,
					width: 40,
					height: 40,
					borderTop: "1.5px solid rgba(0,229,255,0.5)",
					borderRight: "1.5px solid rgba(0,229,255,0.5)",
				}}
			/>
			{/* Bottom-left */}
			<motion.div
				initial={{ opacity: 0, scale: 0.8 }}
				animate={{ opacity: 1, scale: 1 }}
				transition={{ duration: 0.8, delay: 0.5 }}
				style={{
					position: "absolute",
					bottom: 32,
					left: 32,
					width: 40,
					height: 40,
					borderBottom: "1.5px solid rgba(118,255,3,0.5)",
					borderLeft: "1.5px solid rgba(118,255,3,0.5)",
				}}
			/>
			{/* Bottom-right */}
			<motion.div
				initial={{ opacity: 0, scale: 0.8 }}
				animate={{ opacity: 1, scale: 1 }}
				transition={{ duration: 0.8, delay: 0.6 }}
				style={{
					position: "absolute",
					bottom: 32,
					right: 32,
					width: 40,
					height: 40,
					borderBottom: "1.5px solid rgba(255,234,0,0.5)",
					borderRight: "1.5px solid rgba(255,234,0,0.5)",
				}}
			/>

			{/* Vertical rule — left side */}
			<motion.div
				initial={{ scaleY: 0, opacity: 0 }}
				animate={{ scaleY: 1, opacity: 1 }}
				transition={{ duration: 1.2, delay: 0.6, ease: [0.4, 0, 0.2, 1] }}
				style={{
					position: "absolute",
					left: 32,
					top: "15%",
					bottom: "15%",
					width: 1,
					background:
						"linear-gradient(to bottom, transparent, rgba(255,23,68,0.25) 30%, rgba(0,229,255,0.2) 70%, transparent)",
					transformOrigin: "top",
				}}
			/>

			{/* Horizontal rule — bottom */}
			<motion.div
				initial={{ scaleX: 0, opacity: 0 }}
				animate={{ scaleX: 1, opacity: 1 }}
				transition={{ duration: 1.2, delay: 0.7, ease: [0.4, 0, 0.2, 1] }}
				style={{
					position: "absolute",
					bottom: 80,
					left: "8%",
					right: "8%",
					height: 1,
					background:
						"linear-gradient(to right, transparent, rgba(118,255,3,0.2) 20%, rgba(255,234,0,0.15) 80%, transparent)",
					transformOrigin: "left",
				}}
			/>

			{/* Center crosshair */}
			<motion.div
				initial={{ opacity: 0, scale: 0 }}
				animate={{ opacity: 1, scale: 1 }}
				transition={{ duration: 0.6, delay: 1.0 }}
				style={{
					position: "absolute",
					top: "50%",
					left: "50%",
					transform: "translate(-50%, -50%)",
					width: 8,
					height: 8,
					borderRadius: "50%",
					border: "1px solid rgba(240,238,255,0.2)",
				}}
			/>
		</div>
	);
}

// Dimension stripe — right edge
function DimensionStripe() {
	return (
		<motion.div
			initial={{ opacity: 0, x: 20 }}
			animate={{ opacity: 1, x: 0 }}
			transition={{ duration: 0.8, delay: 0.9 }}
			style={{
				position: "fixed",
				right: 0,
				top: "50%",
				transform: "translateY(-50%)",
				zIndex: 10,
				display: "flex",
				flexDirection: "column",
			}}
		>
			{PRISM_COLORS.map((dim) => (
				<div
					key={dim.label}
					style={{
						width: 4,
						height: "22vh",
						background: dim.hex,
						opacity: 0.7,
					}}
				/>
			))}
		</motion.div>
	);
}

const NAV = ["Model", "Practice", "Platform", "About"];

export default function ConceptC() {
	const [scrollY, setScrollY] = useState(0);

	useEffect(() => {
		const onScroll = () => setScrollY(window.scrollY);
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);

	const parallaxY = scrollY * -0.2;

	return (
		<div
			style={{
				minHeight: "100dvh",
				backgroundColor: BG,
				color: WHITE,
				fontFamily: "Geist Variable, sans-serif",
				overflowX: "hidden",
				cursor: "none",
			}}
		>
			<PrismLens />
			<GeometricAccents />
			<DimensionStripe />

			{/* Background: subtle prismatic gradient */}
			<div
				style={{
					position: "fixed",
					inset: 0,
					zIndex: 0,
					background: `
						radial-gradient(ellipse 60% 50% at 15% 30%, rgba(255,23,68,0.05) 0%, transparent 70%),
						radial-gradient(ellipse 50% 60% at 85% 70%, rgba(0,229,255,0.05) 0%, transparent 70%),
						radial-gradient(ellipse 40% 40% at 50% 50%, rgba(118,255,3,0.025) 0%, transparent 70%)
					`,
					pointerEvents: "none",
				}}
			/>

			{/* Nav */}
			<motion.nav
				initial={{ opacity: 0 }}
				animate={{ opacity: 1 }}
				transition={{ duration: 0.6, delay: 0.1 }}
				style={{
					position: "fixed",
					top: 0,
					left: 0,
					right: 0,
					zIndex: 20,
					display: "flex",
					alignItems: "center",
					justifyContent: "space-between",
					padding: "20px 48px",
				}}
			>
				<span
					style={{
						fontSize: 11,
						letterSpacing: "0.2em",
						textTransform: "uppercase",
						color: "rgba(240,238,255,0.35)",
						fontFamily: "monospace",
					}}
				>
					ablativ
				</span>
				<div style={{ display: "flex", gap: 32 }}>
					{NAV.map((item) => (
						<button
							key={item}
							type="button"
							style={{
								fontSize: 10,
								letterSpacing: "0.14em",
								textTransform: "uppercase",
								color: "rgba(240,238,255,0.3)",
								cursor: "pointer",
								transition: "color 0.15s ease",
								background: "none",
								border: "none",
								padding: 0,
								fontFamily: "inherit",
							}}
							onMouseOver={(e) =>
								(e.currentTarget.style.color = "rgba(240,238,255,0.9)")
							}
							onFocus={(e) =>
								(e.currentTarget.style.color = "rgba(240,238,255,0.9)")
							}
							onMouseOut={(e) =>
								(e.currentTarget.style.color = "rgba(240,238,255,0.3)")
							}
							onBlur={(e) =>
								(e.currentTarget.style.color = "rgba(240,238,255,0.3)")
							}
						>
							{item}
						</button>
					))}
				</div>
			</motion.nav>

			{/* Hero */}
			<div
				style={{
					position: "relative",
					zIndex: 10,
					minHeight: "100dvh",
					display: "flex",
					flexDirection: "column",
					justifyContent: "center",
					padding: "0 48px 0 64px",
				}}
			>
				<motion.div style={{ transform: `translateY(${parallaxY}px)` }}>
					{/* Eyebrow */}
					<motion.div
						initial={{ opacity: 0, x: -12 }}
						animate={{ opacity: 1, x: 0 }}
						transition={{ duration: 0.7, delay: 0.3 }}
						style={{
							display: "flex",
							alignItems: "center",
							gap: 12,
							marginBottom: "2.5rem",
						}}
					>
						<div
							style={{
								width: 28,
								height: 1.5,
								background: "rgba(255,23,68,0.8)",
							}}
						/>
						<span
							style={{
								fontSize: 9,
								letterSpacing: "0.22em",
								textTransform: "uppercase",
								color: "rgba(255,23,68,0.8)",
								fontFamily: "monospace",
							}}
						>
							AI Capability Development
						</span>
					</motion.div>

					{/* Giant headline */}
					<motion.h1
						initial={{ opacity: 0, y: 28 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.9, delay: 0.4, ease: [0.15, 0, 0, 1] }}
						style={{
							fontWeight: 900,
							lineHeight: 0.88,
							letterSpacing: "-0.05em",
							fontSize: "clamp(5.5rem, 15vw, 14rem)",
							marginBottom: "1rem",
							maxWidth: "12ch",
						}}
					>
						<ChromaticText style={{ display: "block", color: WHITE }}>
							We build
						</ChromaticText>
						<span
							style={{
								display: "block",
								color: "transparent",
								WebkitTextStroke: "1.5px rgba(240,238,255,0.35)",
							}}
						>
							capacity.
						</span>
					</motion.h1>

					{/* Sub-headline — right-aligned offset */}
					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						transition={{ duration: 0.7, delay: 0.75 }}
						style={{
							display: "flex",
							justifyContent: "flex-end",
							paddingRight: "12vw",
							marginTop: "2.5rem",
						}}
					>
						<p
							style={{
								fontWeight: 300,
								fontSize: "clamp(0.85rem, 1.4vw, 1.05rem)",
								color: "rgba(240,238,255,0.45)",
								maxWidth: "36ch",
								lineHeight: 1.7,
								letterSpacing: "0.005em",
								borderLeft: "1.5px solid rgba(0,229,255,0.3)",
								paddingLeft: 16,
							}}
						>
							Not training. Not consulting. Not a platform. The genuine capacity
							for your people to work with AI — and keep working with it.
						</p>
					</motion.div>
				</motion.div>
			</div>

			{/* Dimension grid — below the fold */}
			<div
				style={{
					position: "relative",
					zIndex: 10,
					padding: "80px 48px 80px 64px",
					display: "grid",
					gridTemplateColumns: "repeat(4, 1fr)",
					gap: 1,
					background: "rgba(240,238,255,0.03)",
				}}
			>
				{PRISM_COLORS.map((dim, i) => (
					<motion.div
						key={dim.label}
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.6, delay: i * 0.1, ease: [0.2, 0, 0, 1] }}
						style={{
							padding: "40px 32px",
							borderTop: `2px solid ${dim.hex}`,
							background: "rgba(8,4,12,0.5)",
							position: "relative",
							overflow: "hidden",
						}}
					>
						{/* Background colour bleed */}
						<div
							style={{
								position: "absolute",
								top: 0,
								left: 0,
								right: 0,
								height: "40%",
								background: `linear-gradient(to bottom, ${dim.hex}10, transparent)`,
								pointerEvents: "none",
							}}
						/>

						<div
							style={{
								fontFamily: "monospace",
								fontSize: 9,
								letterSpacing: "0.18em",
								color: dim.hex,
								textTransform: "uppercase",
								marginBottom: 20,
								opacity: 0.8,
							}}
						>
							0{i + 1}
						</div>
						<div
							style={{
								fontWeight: 700,
								fontSize: "clamp(1.1rem, 2vw, 1.6rem)",
								letterSpacing: "-0.03em",
								color: WHITE,
								marginBottom: 12,
							}}
						>
							{dim.label}
						</div>
						<div
							style={{
								fontSize: "clamp(0.7rem, 1vw, 0.85rem)",
								color: "rgba(240,238,255,0.3)",
								lineHeight: 1.6,
							}}
						>
							{
								[
									"Embedding AI capability into organisational direction.",
									"Shifting the beliefs and behaviours that make change stick.",
									"Building the systems and skills that make AI real.",
									"Creating accountability structures that endure.",
								][i]
							}
						</div>
					</motion.div>
				))}
			</div>
		</div>
	);
}
