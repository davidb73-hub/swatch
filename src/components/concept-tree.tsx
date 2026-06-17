import { useEffect, useRef, useState } from "react";

export type ConceptKey =
	| "a"
	| "b"
	| "c"
	| "d"
	| "e"
	| "f"
	| "g"
	| "h"
	| "i"
	| "j"
	| "k"
	| "l"
	| "m"
	| "n"
	| "o";

const CONCEPTS: { key: ConceptKey; label: string; subtitle: string }[] = [
	{
		key: "a",
		label: "Paper",
		subtitle: "editorial · warm · light",
	},
	{
		key: "b",
		label: "Void",
		subtitle: "aurora · cold · dark",
	},
	{
		key: "c",
		label: "Chromatic",
		subtitle: "prismatic · bold · saturated",
	},
	{
		key: "d",
		label: "The Crevasse",
		subtitle: "topographic · geological · dark",
	},
	{
		key: "e",
		label: "The Ledger",
		subtitle: "accounting · swiss · light",
	},
	{
		key: "f",
		label: "The Signal",
		subtitle: "oscilloscope · phosphor · crt",
	},
	{
		key: "g",
		label: "The Audit",
		subtitle: "terminal · log · governance",
	},
	{
		key: "h",
		label: "The Framework",
		subtitle: "native brand · matrix · hover",
	},
	{
		key: "i",
		label: "The Rupture",
		subtitle: "tear · drag · before/after",
	},
	{
		key: "j",
		label: "The Brief",
		subtitle: "classified · redaction · reveal",
	},
	{
		key: "k",
		label: "The Dispatch",
		subtitle: "editorial · newspaper · data",
	},
	{
		key: "l",
		label: "The Diagnostic",
		subtitle: "product · score · dashboard",
	},
	{
		key: "m",
		label: "The Proof",
		subtitle: "evidence wall · filterable · hover",
	},
	{
		key: "n",
		label: "The Contrast",
		subtitle: "competitive · table · rebuttal",
	},
	{
		key: "o",
		label: "The Weight",
		subtitle: "typographic · cinematic · single stat",
	},
];

export function ConceptTree({
	selected,
	onSelect,
}: {
	selected: ConceptKey;
	onSelect: (key: ConceptKey) => void;
}) {
	const [open, setOpen] = useState(false);
	const [visible, setVisible] = useState(false);
	const panelRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		if (open) {
			requestAnimationFrame(() => setVisible(true));
		}
	}, [open]);

	useEffect(() => {
		if (!open) return;
		function handleKey(e: KeyboardEvent) {
			if (e.key === "Escape") {
				setVisible(false);
				setTimeout(() => setOpen(false), 250);
			}
		}
		window.addEventListener("keydown", handleKey);
		return () => window.removeEventListener("keydown", handleKey);
	}, [open]);

	function close() {
		setVisible(false);
		setTimeout(() => setOpen(false), 250);
	}

	const current = CONCEPTS.find((c) => c.key === selected);

	return (
		<>
			{/* Pill toggle */}
			<button
				type="button"
				onClick={() => setOpen(true)}
				className="fixed bottom-5 left-5 z-[100] flex items-center gap-2 rounded-full px-3 py-1.5 transition-opacity duration-200"
				style={{
					background: "rgba(0,0,0,0.18)",
					backdropFilter: "blur(12px)",
					border: "1px solid rgba(0,0,0,0.08)",
					opacity: open ? 0 : 1,
					pointerEvents: open ? "none" : undefined,
					color: "rgba(0,0,0,0.4)",
				}}
			>
				<span
					style={{
						fontSize: 9,
						letterSpacing: "0.14em",
						textTransform: "uppercase",
						fontFamily: "monospace",
					}}
				>
					{current?.key.toUpperCase()} — {current?.label}
				</span>
			</button>

			{/* Overlay panel */}
			{open && (
				<>
					{/* Backdrop */}
					<button
						type="button"
						aria-label="Close"
						className="fixed inset-0 z-[99]"
						style={{
							background: "transparent",
							border: "none",
							cursor: "default",
						}}
						onClick={close}
					/>

					{/* Panel */}
					<div
						ref={panelRef}
						className="fixed bottom-5 left-5 z-[100] flex flex-col gap-1 transition-all duration-250 ease-out"
						style={{
							opacity: visible ? 1 : 0,
							transform: visible ? "translateY(0)" : "translateY(8px)",
						}}
					>
						{CONCEPTS.map((concept) => {
							const isSel = concept.key === selected;
							return (
								<button
									key={concept.key}
									type="button"
									onClick={() => {
										onSelect(concept.key);
										close();
									}}
									className="flex items-baseline gap-3 rounded-xl px-4 py-2.5 text-left transition-all duration-150"
									style={{
										background: isSel ? "rgba(0,0,0,0.88)" : "rgba(0,0,0,0.06)",
										backdropFilter: "blur(12px)",
										border: "1px solid rgba(0,0,0,0.06)",
									}}
								>
									<span
										style={{
											fontSize: 11,
											fontWeight: 600,
											letterSpacing: "0.06em",
											textTransform: "uppercase",
											color: isSel
												? "rgba(255,255,255,0.95)"
												: "rgba(0,0,0,0.7)",
											minWidth: 14,
											fontFamily: "monospace",
										}}
									>
										{concept.key.toUpperCase()}
									</span>
									<span
										style={{
											fontSize: 13,
											fontWeight: isSel ? 500 : 400,
											color: isSel
												? "rgba(255,255,255,0.9)"
												: "rgba(0,0,0,0.65)",
											letterSpacing: "-0.01em",
										}}
									>
										{concept.label}
									</span>
									<span
										style={{
											fontSize: 10,
											color: isSel
												? "rgba(255,255,255,0.35)"
												: "rgba(0,0,0,0.3)",
											letterSpacing: "0.06em",
										}}
									>
										{concept.subtitle}
									</span>
								</button>
							);
						})}

						<button
							type="button"
							onClick={close}
							className="mt-1 px-4 py-1 text-left transition-opacity duration-150 hover:opacity-60"
							style={{
								fontSize: 9,
								letterSpacing: "0.14em",
								textTransform: "uppercase",
								fontFamily: "monospace",
								color: "rgba(0,0,0,0.3)",
							}}
						>
							close
						</button>
					</div>
				</>
			)}
		</>
	);
}
