import { useEffect, useRef } from "react";

/**
 * Concept D: "The Crevasse"
 *
 * The pilot-to-production gap — made literal.
 * A topographic night survey of the Australian AI landscape.
 *
 * Left half: pilot country — warm amber, high amplitude chaos.
 * Right half: production country — cool steel, ordered rhythm.
 * Centre: the crevasse — where 72% of organisations disappear.
 *
 * Palette:
 *   Survey dark: #090d0b
 *   Pilot contours: #a07030 → #c49a3a (warm ochre)
 *   Production contours: #1e5a6e → #3a8fa8 (cool steel)
 *   Crevasse: absolute void
 *   Grid: rgba(150,200,140,0.055)
 *   Survey text: #6a9a60
 */

function snoise(x: number, seed: number): number {
	return (
		Math.sin(x * 0.0055 + seed) * 0.46 +
		Math.sin(x * 0.013 + seed * 2.3) * 0.27 +
		Math.sin(x * 0.029 + seed * 0.9) * 0.15 +
		Math.sin(x * 0.067 + seed * 3.4) * 0.08 +
		Math.sin(x * 0.131 + seed * 1.7) * 0.04
	);
}

function lerp(a: number, b: number, t: number) {
	return a + (b - a) * Math.max(0, Math.min(1, t));
}

const N_LINES = 46;
const CREV_FRAC = 0.44;
const CREV_W = 52;

const SEEDS = Array.from({ length: N_LINES }, (_, i) => i * 1.618 + 0.577);

export default function ConceptD() {
	const canvasRef = useRef<HTMLCanvasElement>(null);
	const mouseRef = useRef({ x: -1, y: -1 });
	const rafRef = useRef(0);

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
			ctx.clearRect(0, 0, W, H);

			// Background
			ctx.fillStyle = "#090d0b";
			ctx.fillRect(0, 0, W, H);

			// Survey grid
			ctx.strokeStyle = "rgba(150,200,140,0.055)";
			ctx.lineWidth = 1;
			for (let gx = 0; gx < W; gx += 80) {
				ctx.beginPath();
				ctx.moveTo(gx, 0);
				ctx.lineTo(gx, H);
				ctx.stroke();
			}
			for (let gy = 0; gy < H; gy += 80) {
				ctx.beginPath();
				ctx.moveTo(0, gy);
				ctx.lineTo(W, gy);
				ctx.stroke();
			}

			const crevX = W * CREV_FRAC;
			const halfCrev = CREV_W / 2;
			const t = ms * 0.000035;

			// Terrain lines
			for (let i = 0; i < N_LINES; i++) {
				const baseY = ((i + 0.5) / N_LINES) * H;
				const seed = SEEDS[i] ?? i;
				// Lines in middle of canvas are slightly more opaque
				const centerBias = 1 - Math.abs(i / N_LINES - 0.5) * 0.8;
				const alphaBase = lerp(0.18, 0.62, centerBias);

				// Left path — warm amber, high amplitude
				ctx.beginPath();
				let first = true;
				for (let px = 0; px <= crevX - halfCrev; px += 2) {
					const amp = 34 * lerp(0.6, 1.0, px / (crevX - halfCrev));
					const n = snoise(px * 0.9 + t * 8, seed);
					const py = baseY + n * amp;
					if (first) {
						ctx.moveTo(px, py);
						first = false;
					} else {
						ctx.lineTo(px, py);
					}
				}
				// Brighter near crevasse edge
				const pilotR = 0xc4;
				const pilotG = 0x8a;
				const pilotB = 0x28;
				ctx.strokeStyle = `rgba(${pilotR},${pilotG},${pilotB},${alphaBase})`;
				ctx.lineWidth = 1;
				ctx.stroke();

				// Right path — cool steel, low amplitude
				ctx.beginPath();
				first = true;
				for (let px = crevX + halfCrev; px <= W; px += 2) {
					const t2 = 1 - (px - (crevX + halfCrev)) / (W - (crevX + halfCrev));
					const amp = 13 * lerp(0.5, 1.0, t2);
					const n = snoise(px * 0.9 + t * 5, seed + 4.2);
					const py = baseY + n * amp;
					if (first) {
						ctx.moveTo(px, py);
						first = false;
					} else {
						ctx.lineTo(px, py);
					}
				}
				const prodR = 0x38;
				const prodG = 0x90;
				const prodB = 0xa8;
				ctx.strokeStyle = `rgba(${prodR},${prodG},${prodB},${alphaBase})`;
				ctx.lineWidth = 1;
				ctx.stroke();
			}

			// Crevasse — black void with feathered edges
			const cvGrad = ctx.createLinearGradient(
				crevX - halfCrev - 28,
				0,
				crevX + halfCrev + 28,
				0,
			);
			cvGrad.addColorStop(0, "rgba(0,0,0,0)");
			cvGrad.addColorStop(0.18, "rgba(0,0,0,0.98)");
			cvGrad.addColorStop(0.82, "rgba(0,0,0,0.98)");
			cvGrad.addColorStop(1, "rgba(0,0,0,0)");
			ctx.fillStyle = cvGrad;
			ctx.fillRect(crevX - halfCrev - 28, 0, CREV_W + 56, H);

			// Crevasse depth glow — faint red at the very bottom edge
			const depthGrad = ctx.createLinearGradient(
				crevX - halfCrev,
				0,
				crevX + halfCrev,
				0,
			);
			depthGrad.addColorStop(0, "rgba(180,60,20,0.0)");
			depthGrad.addColorStop(0.5, "rgba(180,60,20,0.12)");
			depthGrad.addColorStop(1, "rgba(180,60,20,0.0)");
			ctx.fillStyle = depthGrad;
			ctx.fillRect(crevX - halfCrev, H * 0.7, CREV_W, H * 0.3);

			// Bridge — follows mouse Y if near the crevasse
			const mx = mouseRef.current.x;
			const my = mouseRef.current.y;
			if (mx >= 0 && Math.abs(mx - crevX) < W * 0.28) {
				ctx.setLineDash([3, 5]);
				ctx.strokeStyle = "rgba(255,255,255,0.55)";
				ctx.lineWidth = 1;
				ctx.beginPath();
				ctx.moveTo(crevX - halfCrev, my);
				ctx.lineTo(crevX + halfCrev, my);
				ctx.stroke();
				ctx.setLineDash([]);

				// Anchor dots
				for (const bx of [crevX - halfCrev, crevX + halfCrev]) {
					ctx.beginPath();
					ctx.arc(bx, my, 2.5, 0, Math.PI * 2);
					ctx.fillStyle = "rgba(255,255,255,0.75)";
					ctx.fill();
				}

				// "28%" label on the bridge
				ctx.fillStyle = "rgba(255,255,255,0.4)";
				ctx.font = "9px 'Courier New', monospace";
				ctx.textAlign = "center";
				ctx.fillText("28%", crevX, my - 6);
			}

			rafRef.current = requestAnimationFrame(draw);
		}

		rafRef.current = requestAnimationFrame(draw);

		function onMove(e: MouseEvent) {
			const rect = canvas!.getBoundingClientRect();
			mouseRef.current = {
				x: e.clientX - rect.left,
				y: e.clientY - rect.top,
			};
		}
		function onLeave() {
			mouseRef.current = { x: -1, y: -1 };
		}
		canvas.addEventListener("mousemove", onMove);
		canvas.addEventListener("mouseleave", onLeave);

		return () => {
			cancelAnimationFrame(rafRef.current);
			ro.disconnect();
			canvas.removeEventListener("mousemove", onMove);
			canvas.removeEventListener("mouseleave", onLeave);
		};
	}, []);

	return (
		<div
			style={{
				position: "fixed",
				inset: 0,
				background: "#090d0b",
				fontFamily: "'Courier New', Courier, monospace",
				overflow: "hidden",
			}}
		>
			<canvas
				ref={canvasRef}
				style={{
					position: "absolute",
					inset: 0,
					width: "100%",
					height: "100%",
				}}
			/>

			{/* Survey labels */}
			<div
				style={{
					position: "absolute",
					inset: 0,
					pointerEvents: "none",
					color: "#6a9a60",
				}}
			>
				{/* Top labels */}
				<div
					style={{
						position: "absolute",
						top: 32,
						left: 36,
						fontSize: 9,
						letterSpacing: "0.22em",
						textTransform: "uppercase",
						opacity: 0.7,
					}}
				>
					PILOT COUNTRY
				</div>
				<div
					style={{
						position: "absolute",
						top: 20,
						left: 36,
						fontSize: 22,
						fontWeight: 700,
						letterSpacing: "0.04em",
						color: "#c49a3a",
						opacity: 0.55,
					}}
				>
					EXPERIMENTATION
				</div>

				<div
					style={{
						position: "absolute",
						top: 32,
						right: 36,
						fontSize: 9,
						letterSpacing: "0.22em",
						textTransform: "uppercase",
						opacity: 0.7,
						textAlign: "right",
					}}
				>
					PRODUCTION COUNTRY
				</div>
				<div
					style={{
						position: "absolute",
						top: 20,
						right: 36,
						fontSize: 22,
						fontWeight: 700,
						letterSpacing: "0.04em",
						color: "#3a8fa8",
						opacity: 0.55,
						textAlign: "right",
					}}
				>
					CAPABILITY
				</div>

				{/* Crevasse label — vertical */}
				<div
					style={{
						position: "absolute",
						left: "44%",
						top: "50%",
						transform: "translate(-50%, -50%) rotate(-90deg)",
						fontSize: 8,
						letterSpacing: "0.3em",
						textTransform: "uppercase",
						opacity: 0.45,
						whiteSpace: "nowrap",
					}}
				>
					THE CREVASSE
				</div>

				{/* Stat markers — left */}
				<StatMarker top="22%" left="18%" label="PILOTS INITIATED" value="100%" color="#c49a3a" />
				<StatMarker top="52%" left="8%" label="PILOTS REACHING PRODUCTION" value="28%" color="#c49a3a" />
				<StatMarker top="72%" left="22%" label="ROI MEASURABLE" value="7%" color="#c49a3a" />
				<StatMarker top="38%" left="30%" label="INTEGRATION COMPLETE" value="12%" color="#c49a3a" />

				{/* Stat markers — right */}
				<StatMarker top="25%" right="12%" label="GOVERNED CAPABILITY" value="✓" color="#3a8fa8" />
				<StatMarker top="55%" right="8%" label="MEASURABLE ROI" value="✓" color="#3a8fa8" />
				<StatMarker top="70%" right="20%" label="AUDIT READY" value="✓" color="#3a8fa8" />

				{/* Bottom brand + nav */}
				<div
					style={{
						position: "absolute",
						bottom: 28,
						left: 36,
						fontSize: 10,
						letterSpacing: "0.18em",
						opacity: 0.35,
					}}
				>
					SURVEY GRID 1:UNKNOWN · DATUM: AUSTRALIAN MID-MARKET · REF: ABLATIVE-GS-2026
				</div>

				<div
					style={{
						position: "absolute",
						bottom: 28,
						right: 36,
						fontSize: 18,
						letterSpacing: "0.04em",
						color: "#9cc48a",
						opacity: 0.6,
						fontStyle: "italic",
					}}
				>
					/ablativ/
				</div>

				{/* Right nav */}
				<nav
					style={{
						position: "absolute",
						right: 36,
						top: "50%",
						transform: "translateY(-50%)",
						display: "flex",
						flexDirection: "column",
						gap: 20,
						opacity: 0.5,
					}}
				>
					{["Model", "Practice", "Platform", "About"].map((item) => (
						<div
							key={item}
							style={{
								fontSize: 8,
								letterSpacing: "0.22em",
								textTransform: "uppercase",
								color: "#6a9a60",
							}}
						>
							{item}
						</div>
					))}
				</nav>

				{/* Hover hint */}
				<div
					style={{
						position: "absolute",
						bottom: 56,
						left: "50%",
						transform: "translateX(-50%)",
						fontSize: 8,
						letterSpacing: "0.16em",
						opacity: 0.3,
						textTransform: "uppercase",
					}}
				>
					move cursor near the gap to bridge it
				</div>
			</div>
		</div>
	);
}

function StatMarker({
	top,
	left,
	right,
	label,
	value,
	color,
}: {
	top: string;
	left?: string;
	right?: string;
	label: string;
	value: string;
	color: string;
}) {
	return (
		<div
			style={{
				position: "absolute",
				top,
				left,
				right,
				display: "flex",
				flexDirection: "column",
				gap: 2,
			}}
		>
			{/* Crosshair */}
			<div style={{ display: "flex", alignItems: "center", gap: 4 }}>
				<div
					style={{
						width: 8,
						height: 8,
						border: `1px solid ${color}`,
						opacity: 0.5,
						position: "relative",
						flexShrink: 0,
					}}
				>
					<div
						style={{
							position: "absolute",
							inset: 0,
							display: "flex",
							alignItems: "center",
							justifyContent: "center",
						}}
					>
						<div
							style={{
								width: 2,
								height: 2,
								background: color,
								opacity: 0.8,
							}}
						/>
					</div>
				</div>
				<div
					style={{
						fontSize: 18,
						fontWeight: 700,
						color,
						opacity: 0.7,
						lineHeight: 1,
					}}
				>
					{value}
				</div>
			</div>
			<div
				style={{
					fontSize: 7,
					letterSpacing: "0.16em",
					color: "#6a9a60",
					opacity: 0.55,
					textTransform: "uppercase",
					maxWidth: 90,
					lineHeight: 1.4,
				}}
			>
				{label}
			</div>
		</div>
	);
}
