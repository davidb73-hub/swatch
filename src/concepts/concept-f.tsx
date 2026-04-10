import { useEffect, useRef, useState } from "react";

/**
 * Concept F: "The Signal"
 *
 * A vintage oscilloscope. Two channels. One story.
 *
 * CH1 — UNMANAGED: chaotic noise, high frequency, unreadable.
 * CH2 — ABLATIVE: clean waveform, interpretable, actionable.
 *
 * The entire proposition of AI governance — rendered as signal theory.
 * You cannot measure what you cannot read. You cannot read noise.
 *
 * Palette: phosphor CRT
 *   Screen:   #000e00  (deepest phosphor dark)
 *   Phosphor: #00e040  (primary green)
 *   Dim:      #007a20  (dim phosphor)
 *   Trace:    #00ff55  (bright trace)
 *   Grid:     rgba(0,200,60,0.12)
 *   Text:     #00c030  (readout text)
 *   Scanline: rgba(0,0,0,0.18)
 */

const SCREEN = "#000e00";
const PHOSPHOR = "#00e040";
const DIM = "#007a20";
const TRACE = "#00ff55";
const GRID_C = "rgba(0,200,60,0.12)";
const TEXT_C = "#00c030";

// Simple deterministic pseudo-noise (sum of sines)
function chaos(x: number, t: number): number {
	return (
		Math.sin(x * 0.18 + t * 3.1) * 0.28 +
		Math.sin(x * 0.41 + t * 7.3) * 0.22 +
		Math.sin(x * 0.09 + t * 1.7) * 0.18 +
		Math.sin(x * 0.67 + t * 11.9) * 0.14 +
		Math.sin(x * 1.23 + t * 5.3) * 0.1 +
		Math.sin(x * 2.17 + t * 17.1) * 0.06 +
		Math.sin(x * 3.91 + t * 23.7) * 0.02
	);
}

function clean(x: number, t: number): number {
	return Math.sin(x * 0.06 + t * 0.7) * 0.6 + Math.sin(x * 0.02 + t * 0.3) * 0.25;
}

const READOUTS = [
	{ label: "TIME/DIV", value: "30 DAYS" },
	{ label: "VOLT/DIV", value: "ROI ×1" },
	{ label: "TRIGGER", value: "EXTERNAL" },
	{ label: "COUPLING", value: "DC" },
	{ label: "BANDWIDTH", value: "90 DAY" },
];

const MEASUREMENTS = [
	{ label: "CH1 FREQ", value: "UNMEASURABLE", dim: true },
	{ label: "CH2 FREQ", value: "28% / 90D", dim: false },
	{ label: "CH1 AMP", value: "∞ NOISE", dim: true },
	{ label: "CH2 AMP", value: "STABLE", dim: false },
	{ label: "ROI DELTA", value: "93% UNKNOWN", dim: true },
];

export default function ConceptF() {
	const canvasRef = useRef<HTMLCanvasElement>(null);
	const cursorRef = useRef<number | null>(null);
	const rafRef = useRef(0);
	const [cursorDay, setCursorDay] = useState<number | null>(null);
	const [hovering, setHovering] = useState(false);

	useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;

		let W = 0;
		let H = 0;
		let CH_H = 0; // height per channel

		function resize() {
			W = canvas!.offsetWidth;
			H = canvas!.offsetHeight;
			CH_H = H * 0.4;
			canvas!.width = W * devicePixelRatio;
			canvas!.height = H * devicePixelRatio;
			ctx!.scale(devicePixelRatio, devicePixelRatio);
		}
		resize();
		const ro = new ResizeObserver(resize);
		ro.observe(canvas);

		const TRACE_AREA_L = 180;
		const TRACE_AREA_R = 64;
		const TRACE_W = () => W - TRACE_AREA_L - TRACE_AREA_R;

		function drawChannel(
			yCenter: number,
			label: string,
			waveFn: (x: number, t: number) => number,
			t: number,
			isNoise: boolean,
		) {
			if (!ctx) return;
			const tw = TRACE_W();
			const amplitude = CH_H * 0.38;

			// Channel label
			ctx.fillStyle = isNoise ? `rgba(0,200,60,0.45)` : TRACE;
			ctx.font = `10px 'Courier New', monospace`;
			ctx.textAlign = "left";
			ctx.fillText(label, TRACE_AREA_L, yCenter - CH_H * 0.46);

			// Zero line
			ctx.strokeStyle = "rgba(0,180,50,0.15)";
			ctx.lineWidth = 1;
			ctx.setLineDash([4, 8]);
			ctx.beginPath();
			ctx.moveTo(TRACE_AREA_L, yCenter);
			ctx.lineTo(TRACE_AREA_L + tw, yCenter);
			ctx.stroke();
			ctx.setLineDash([]);

			// Waveform
			ctx.beginPath();
			let first = true;
			for (let px = 0; px <= tw; px += isNoise ? 1 : 2) {
				const xNorm = px / tw;
				const val = waveFn(xNorm * 80, t);
				const py = yCenter + val * amplitude;
				if (first) {
					ctx.moveTo(TRACE_AREA_L + px, py);
					first = false;
				} else {
					ctx.lineTo(TRACE_AREA_L + px, py);
				}
			}

			// Glow pass (wider, dimmer)
			ctx.strokeStyle = isNoise
				? "rgba(0,220,50,0.12)"
				: "rgba(0,255,80,0.2)";
			ctx.lineWidth = isNoise ? 3 : 5;
			ctx.stroke();

			// Sharp pass
			ctx.strokeStyle = isNoise ? "rgba(0,200,50,0.55)" : TRACE;
			ctx.lineWidth = isNoise ? 1 : 1.5;
			ctx.stroke();

			// Cursor read line
			const cx = cursorRef.current;
			if (cx !== null) {
				const relX = cx - TRACE_AREA_L;
				if (relX >= 0 && relX <= tw) {
					const xNorm = relX / tw;
					const val = waveFn(xNorm * 80, t);
					const py = yCenter + val * amplitude;

					// Vertical cursor
					ctx.strokeStyle = "rgba(0,255,80,0.35)";
					ctx.lineWidth = 1;
					ctx.setLineDash([3, 4]);
					ctx.beginPath();
					ctx.moveTo(cx, yCenter - CH_H * 0.5);
					ctx.lineTo(cx, yCenter + CH_H * 0.5);
					ctx.stroke();
					ctx.setLineDash([]);

					// Dot on waveform
					ctx.beginPath();
					ctx.arc(cx, py, 3, 0, Math.PI * 2);
					ctx.fillStyle = TRACE;
					ctx.fill();
				}
			}
		}

		function draw(ms: number) {
			if (!ctx) return;
			const t = ms * 0.001;

			ctx.clearRect(0, 0, W, H);

			// Screen background — very slight gradient for CRT curve suggestion
			const bgGrad = ctx.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, W * 0.6);
			bgGrad.addColorStop(0, "#001800");
			bgGrad.addColorStop(1, "#000a00");
			ctx.fillStyle = bgGrad;
			ctx.fillRect(0, 0, W, H);

			// Phosphor grid
			ctx.strokeStyle = GRID_C;
			ctx.lineWidth = 1;
			const gridDiv = 10;
			const tw = TRACE_W();
			for (let i = 0; i <= gridDiv; i++) {
				const gx = TRACE_AREA_L + (i / gridDiv) * tw;
				ctx.beginPath();
				ctx.moveTo(gx, 0);
				ctx.lineTo(gx, H);
				ctx.stroke();
			}
			for (let i = 0; i <= 8; i++) {
				const gy = (i / 8) * H;
				ctx.beginPath();
				ctx.moveTo(TRACE_AREA_L, gy);
				ctx.lineTo(TRACE_AREA_L + tw, gy);
				ctx.stroke();
			}

			// Channel separator
			ctx.strokeStyle = "rgba(0,180,50,0.2)";
			ctx.lineWidth = 1;
			ctx.setLineDash([2, 6]);
			ctx.beginPath();
			ctx.moveTo(TRACE_AREA_L, H / 2);
			ctx.lineTo(TRACE_AREA_L + tw, H / 2);
			ctx.stroke();
			ctx.setLineDash([]);

			// Channel 1: UNMANAGED (noise)
			drawChannel(H * 0.27, "CH1  UNMANAGED AI", chaos, t, true);

			// Channel 2: ABLATIVE (clean)
			drawChannel(H * 0.73, "CH2  ABLATIVE", clean, t, false);

			// Scanlines overlay — drawn via CSS but reinforce with subtle banding
			// (skipped — handled in CSS below)

			// Left panel — readouts
			ctx.fillStyle = "rgba(0,0,0,0.6)";
			ctx.fillRect(0, 0, TRACE_AREA_L - 12, H);

			ctx.fillStyle = TEXT_C;
			ctx.font = "9px 'Courier New', monospace";
			ctx.textAlign = "left";

			let ry = 28;
			ctx.fillStyle = "rgba(0,200,60,0.55)";
			ctx.fillText("/ablativ/", 14, ry);
			ry += 24;

			ctx.fillStyle = "rgba(0,180,50,0.3)";
			ctx.fillText("────────────", 14, ry);
			ry += 18;

			for (const r of READOUTS) {
				ctx.fillStyle = "rgba(0,160,40,0.5)";
				ctx.fillText(r.label, 14, ry);
				ry += 13;
				ctx.fillStyle = TEXT_C;
				ctx.fillText(r.value, 14, ry);
				ry += 18;
			}

			ry += 10;
			ctx.fillStyle = "rgba(0,180,50,0.3)";
			ctx.fillText("────────────", 14, ry);
			ry += 18;

			for (const m of MEASUREMENTS) {
				ctx.fillStyle = "rgba(0,160,40,0.5)";
				ctx.fillText(m.label, 14, ry);
				ry += 13;
				ctx.fillStyle = m.dim ? "rgba(0,200,50,0.35)" : TRACE;
				ctx.fillText(m.value, 14, ry);
				ry += 18;
			}

			// Cursor day display
			const cx = cursorRef.current;
			if (cx !== null) {
				const relX = cx - TRACE_AREA_L;
				const day = Math.round((Math.max(0, relX) / tw) * 90);
				ctx.fillStyle = TRACE;
				ctx.font = "bold 11px 'Courier New', monospace";
				ctx.textAlign = "center";
				ctx.fillText(`DAY ${day}`, cx, H - 12);
			}

			rafRef.current = requestAnimationFrame(draw);
		}

		rafRef.current = requestAnimationFrame(draw);

		function onMove(e: MouseEvent) {
			const rect = canvas!.getBoundingClientRect();
			cursorRef.current = e.clientX - rect.left;
			const tw = TRACE_W();
			const relX = cursorRef.current - TRACE_AREA_L;
			const day = Math.round((Math.max(0, Math.min(relX, tw)) / tw) * 90);
			setCursorDay(day);
		}
		function onLeave() {
			cursorRef.current = null;
			setCursorDay(null);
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
				background: SCREEN,
				overflow: "hidden",
			}}
			onMouseEnter={() => setHovering(true)}
			onMouseLeave={() => setHovering(false)}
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

			{/* CRT scanlines */}
			<div
				aria-hidden
				style={{
					position: "absolute",
					inset: 0,
					backgroundImage:
						"repeating-linear-gradient(0deg, rgba(0,0,0,0.18) 0px, rgba(0,0,0,0.18) 1px, transparent 1px, transparent 3px)",
					pointerEvents: "none",
					zIndex: 2,
				}}
			/>

			{/* CRT vignette */}
			<div
				aria-hidden
				style={{
					position: "absolute",
					inset: 0,
					background:
						"radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.65) 100%)",
					pointerEvents: "none",
					zIndex: 3,
				}}
			/>

			{/* Nav — bottom right */}
			<nav
				style={{
					position: "absolute",
					bottom: 20,
					right: 20,
					display: "flex",
					gap: 20,
					zIndex: 4,
					pointerEvents: "none",
				}}
			>
				{["Model", "Practice", "Platform", "About"].map((item) => (
					<div
						key={item}
						style={{
							fontSize: 8,
							letterSpacing: "0.22em",
							textTransform: "uppercase",
							color: DIM,
							fontFamily: "'Courier New', monospace",
						}}
					>
						{item}
					</div>
				))}
			</nav>

			{/* Heading — right side */}
			<div
				style={{
					position: "absolute",
					top: 18,
					right: 20,
					textAlign: "right",
					fontFamily: "'Courier New', monospace",
					zIndex: 4,
					pointerEvents: "none",
				}}
			>
				<div
					style={{
						fontSize: 8,
						letterSpacing: "0.22em",
						textTransform: "uppercase",
						color: DIM,
					}}
				>
					DUAL-CHANNEL OSCILLOSCOPE · MODEL OS-9026
				</div>
				<div
					style={{
						fontSize: 9,
						color: "rgba(0,200,60,0.35)",
						marginTop: 4,
						letterSpacing: "0.08em",
					}}
				>
					You cannot measure what you cannot read.
				</div>
			</div>

			{/* Cursor day tooltip */}
			{cursorDay !== null && (
				<div
					style={{
						position: "absolute",
						bottom: 40,
						left: "50%",
						transform: "translateX(-50%)",
						fontFamily: "'Courier New', monospace",
						fontSize: 9,
						letterSpacing: "0.2em",
						color: TEXT_C,
						zIndex: 4,
						pointerEvents: "none",
					}}
				>
					{cursorDay === 0 && "DAY 0 — DIAGNOSTIC INITIATED"}
					{cursorDay > 0 && cursorDay <= 30 && `DAY ${cursorDay} — PHASE 1: SIGNAL CLARITY`}
					{cursorDay > 30 && cursorDay <= 60 && `DAY ${cursorDay} — PHASE 2: WORKFLOW REDESIGN`}
					{cursorDay > 60 && cursorDay <= 90 && `DAY ${cursorDay} — PHASE 3: GOVERNED CAPABILITY`}
				</div>
			)}
		</div>
	);
}
