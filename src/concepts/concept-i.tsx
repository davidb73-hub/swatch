import { useEffect, useRef, useState } from "react";

/**
 * Concept I: "The Rupture"
 *
 * A vertical tear through the screen. Drag it.
 *
 * Left of the tear: the unmanaged state — noise, heat, chaos.
 * Right of the tear: the governed state — void, clarity, potential.
 * The tear is the diagnostic moment. Everything after it is different.
 *
 * "If you are not sure which side of that line your organisation is on,
 *  that is the answer." — Ablative
 *
 * Palette:
 *   Chaos side: warm amber-brown noise (#1a0e08)
 *   Governed side: deep abyss (#060e14)
 *   Tear light: signal teal (#00C8A0)
 *   Text (right): #F0F4F7
 */

const ABYSS = "#060e14";
const SIGNAL = "#00C8A0";
const FROST = "#F0F4F7";
const SKY = "#7AAFC7";

// Simple noise for chaos texture
function noiseVal(x: number, y: number, t: number): number {
	return (
		Math.sin(x * 0.04 + y * 0.017 + t * 0.8) * 0.35 +
		Math.sin(x * 0.011 + y * 0.037 + t * 0.4) * 0.28 +
		Math.sin(x * 0.071 + y * 0.009 + t * 1.3) * 0.18 +
		Math.sin(x * 0.023 + y * 0.053 + t * 0.6) * 0.12 +
		Math.sin(x * 0.13 + y * 0.021 + t * 2.1) * 0.07
	);
}

const QUOTES = [
	{
		stat: "28%",
		line: "of pilots reach\nproduction.",
	},
	{
		stat: "93%",
		line: "cannot measure\nAI ROI.",
	},
	{
		stat: "88%",
		line: "face integration\nfailure.",
	},
];

export default function ConceptI() {
	const canvasRef = useRef<HTMLCanvasElement>(null);
	const tearXRef = useRef(0.5); // 0-1 normalised
	const isDragging = useRef(false);
	const rafRef = useRef(0);
	const [tearPct, setTearPct] = useState(50);
	const [quoteIdx] = useState(0);

	useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;

		let W = 0;
		let H = 0;

		function resize() {
			W = canvas!.offsetWidth;
			H = canvas!.offsetHeight;
			canvas!.width = W * devicePixelRatio;
			canvas!.height = H * devicePixelRatio;
			ctx!.scale(devicePixelRatio, devicePixelRatio);
		}
		resize();
		const ro = new ResizeObserver(resize);
		ro.observe(canvas);

		function draw(ms: number) {
			if (!ctx) return;
			const t = ms * 0.0004;
			const tearX = tearXRef.current * W;

			ctx.clearRect(0, 0, W, H);

			// ── Left side: chaos (noise texture with warm colours) ──
			const imageData = ctx.createImageData(Math.ceil(tearX), H);
			const px = imageData.data;
			for (let y = 0; y < H; y += 2) {
				for (let x = 0; x < Math.ceil(tearX); x += 2) {
					const n = noiseVal(x, y, t);
					// Warm dark amber noise
					const base = 0.08 + (n * 0.5 + 0.5) * 0.14;
					const r = Math.round(base * 255 * 1.8);
					const g = Math.round(base * 255 * 0.9);
					const b = Math.round(base * 255 * 0.4);
					const idx = (y * Math.ceil(tearX) + x) * 4;
					for (let dy = 0; dy < 2; dy++) {
						for (let dx = 0; dx < 2; dx++) {
							const i2 = ((y + dy) * Math.ceil(tearX) + (x + dx)) * 4;
							if (i2 + 3 < px.length) {
								px[i2] = r;
								px[i2 + 1] = g;
								px[i2 + 2] = b;
								px[i2 + 3] = 255;
							}
						}
					}
					void idx;
				}
			}
			ctx.putImageData(imageData, 0, 0);

			// ── Right side: abyss ──
			ctx.fillStyle = ABYSS;
			ctx.fillRect(tearX, 0, W - tearX, H);

			// Subtle grid on right
			ctx.strokeStyle = "rgba(37,99,168,0.07)";
			ctx.lineWidth = 1;
			for (let gx = tearX; gx < W; gx += 80) {
				ctx.beginPath();
				ctx.moveTo(gx, 0);
				ctx.lineTo(gx, H);
				ctx.stroke();
			}
			for (let gy = 0; gy < H; gy += 80) {
				ctx.beginPath();
				ctx.moveTo(tearX, gy);
				ctx.lineTo(W, gy);
				ctx.stroke();
			}

			// ── The tear / rupture ──
			// Jagged edge — wiggle based on noise
			ctx.beginPath();
			ctx.moveTo(tearX, 0);

			const SEGS = 60;
			for (let i = 0; i <= SEGS; i++) {
				const fy = (i / SEGS) * H;
				const jitter = Math.sin(fy * 0.04 + t * 1.2) * 4 + Math.sin(fy * 0.1 + t * 2.3) * 2;
				ctx.lineTo(tearX + jitter, fy);
			}
			ctx.lineTo(tearX, H);
			ctx.strokeStyle = SIGNAL;
			ctx.lineWidth = 1.5;
			ctx.stroke();

			// Tear glow — teal light bleeding
			const tearGrad = ctx.createLinearGradient(tearX - 60, 0, tearX + 60, 0);
			tearGrad.addColorStop(0, "rgba(0,200,160,0)");
			tearGrad.addColorStop(0.3, "rgba(0,200,160,0.18)");
			tearGrad.addColorStop(0.5, "rgba(0,200,160,0.32)");
			tearGrad.addColorStop(0.7, "rgba(0,200,160,0.12)");
			tearGrad.addColorStop(1, "rgba(0,200,160,0)");
			ctx.fillStyle = tearGrad;
			ctx.fillRect(tearX - 60, 0, 120, H);

			// Bright glow line at centre of tear
			const lineGrad = ctx.createLinearGradient(0, 0, 0, H);
			lineGrad.addColorStop(0, "rgba(0,200,160,0.6)");
			lineGrad.addColorStop(0.5, "rgba(0,200,160,0.9)");
			lineGrad.addColorStop(1, "rgba(0,200,160,0.6)");
			ctx.strokeStyle = lineGrad;
			ctx.lineWidth = 2;
			ctx.beginPath();
			for (let i = 0; i <= SEGS; i++) {
				const fy = (i / SEGS) * H;
				const jitter = Math.sin(fy * 0.04 + t * 1.2) * 4 + Math.sin(fy * 0.1 + t * 2.3) * 2;
				if (i === 0) ctx.moveTo(tearX + jitter, fy);
				else ctx.lineTo(tearX + jitter, fy);
			}
			ctx.stroke();

			rafRef.current = requestAnimationFrame(draw);
		}

		rafRef.current = requestAnimationFrame(draw);

		function onMove(e: MouseEvent | TouchEvent) {
			if (!isDragging.current) return;
			const rect = canvas!.getBoundingClientRect();
			const clientX = "touches" in e ? e.touches[0]!.clientX : e.clientX;
			const nx = Math.max(0.12, Math.min(0.88, (clientX - rect.left) / rect.width));
			tearXRef.current = nx;
			setTearPct(Math.round(nx * 100));
		}
		function onDown(e: MouseEvent | TouchEvent) {
			isDragging.current = true;
			onMove(e);
		}
		function onUp() {
			isDragging.current = false;
		}

		canvas.addEventListener("mousedown", onDown);
		canvas.addEventListener("mousemove", onMove);
		window.addEventListener("mouseup", onUp);
		canvas.addEventListener("touchstart", onDown, { passive: true });
		canvas.addEventListener("touchmove", onMove, { passive: true });
		window.addEventListener("touchend", onUp);

		return () => {
			cancelAnimationFrame(rafRef.current);
			ro.disconnect();
			canvas.removeEventListener("mousedown", onDown);
			canvas.removeEventListener("mousemove", onMove);
			window.removeEventListener("mouseup", onUp);
			canvas.removeEventListener("touchstart", onDown);
			canvas.removeEventListener("touchmove", onMove);
			window.removeEventListener("touchend", onUp);
		};
	}, []);

	const q = QUOTES[quoteIdx]!;
	const rightFrac = 1 - tearPct / 100;

	return (
		<div
			style={{
				position: "fixed",
				inset: 0,
				cursor: "ew-resize",
				userSelect: "none",
				fontFamily: "'DM Sans', system-ui, sans-serif",
			}}
		>
			<canvas
				ref={canvasRef}
				style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
			/>

			{/* Left label — chaos side */}
			<div
				style={{
					position: "absolute",
					top: 36,
					left: 28,
					pointerEvents: "none",
					opacity: Math.min(1, tearPct / 30),
				}}
			>
				<div
					style={{
						fontSize: 9,
						letterSpacing: "0.2em",
						textTransform: "uppercase",
						color: "rgba(180,130,70,0.6)",
					}}
				>
					Unmanaged
				</div>
				<div
					style={{
						fontFamily: "'Fraunces', Georgia, serif",
						fontWeight: 300,
						fontSize: 28,
						color: "rgba(200,150,80,0.55)",
						lineHeight: 1.1,
					}}
				>
					{q.stat}
				</div>
				<div
					style={{
						fontSize: 10,
						color: "rgba(180,130,70,0.5)",
						marginTop: 4,
						whiteSpace: "pre-line",
						lineHeight: 1.45,
					}}
				>
					{q.line}
				</div>
			</div>

			{/* Right text — governed side */}
			<div
				style={{
					position: "absolute",
					top: "50%",
					transform: "translateY(-50%)",
					left: `${tearPct + 4}%`,
					right: 48,
					pointerEvents: "none",
					opacity: Math.min(1, rightFrac * 5),
					transition: "opacity 100ms",
				}}
			>
				<div
					style={{
						display: "flex",
						alignItems: "center",
						gap: 10,
						marginBottom: 16,
					}}
				>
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
						Governed Capability
					</span>
				</div>
				<h2
					style={{
						fontFamily: "'Fraunces', Georgia, serif",
						fontWeight: 300,
						fontSize: "clamp(24px, 3vw, 42px)",
						color: FROST,
						lineHeight: 1.15,
						margin: 0,
						marginBottom: 16,
						letterSpacing: "-0.01em",
					}}
				>
					If you are not sure
					<br />
					<em style={{ fontStyle: "italic", color: SKY }}>
						which side of that line
					</em>
					<br />
					your organisation is on —
				</h2>
				<p
					style={{
						fontFamily: "'Fraunces', Georgia, serif",
						fontWeight: 300,
						fontStyle: "italic",
						fontSize: "clamp(18px, 2vw, 26px)",
						color: SIGNAL,
						margin: 0,
						marginBottom: 32,
						lineHeight: 1.2,
					}}
				>
					that is the answer.
				</p>
				<button
					type="button"
					style={{
						fontSize: 10,
						letterSpacing: "0.14em",
						textTransform: "uppercase",
						fontWeight: 500,
						color: ABYSS,
						background: SIGNAL,
						border: "none",
						padding: "10px 22px",
						borderRadius: 6,
						cursor: "pointer",
					}}
				>
					Request Diagnostic
				</button>
			</div>

			{/* Drag hint */}
			<div
				style={{
					position: "absolute",
					bottom: 24,
					left: "50%",
					transform: "translateX(-50%)",
					fontSize: 8,
					letterSpacing: "0.2em",
					textTransform: "uppercase",
					color: `${SIGNAL}70`,
					pointerEvents: "none",
					fontFamily: "'DM Sans', system-ui, sans-serif",
				}}
			>
				drag the tear · {tearPct}% unmanaged
			</div>

			{/* Wordmark */}
			<div
				style={{
					position: "absolute",
					bottom: 24,
					right: 32,
					fontFamily: "'Fraunces', Georgia, serif",
					fontWeight: 300,
					fontStyle: "italic",
					fontSize: 14,
					color: `rgba(240,244,247,0.3)`,
					pointerEvents: "none",
				}}
			>
				/ablativ/
			</div>

			{/* Nav */}
			<nav
				style={{
					position: "absolute",
					top: 20,
					right: 32,
					display: "flex",
					gap: 24,
					pointerEvents: "none",
				}}
			>
				{["Model", "Practice", "Platform", "About"].map((item) => (
					<div
						key={item}
						style={{
							fontSize: 9,
							letterSpacing: "0.2em",
							textTransform: "uppercase",
							color: `rgba(122,175,199,0.45)`,
						}}
					>
						{item}
					</div>
				))}
			</nav>
		</div>
	);
}
