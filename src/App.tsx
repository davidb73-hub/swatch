import { useState } from "react";
import type { ConceptKey } from "./components/concept-tree";
import { ConceptTree } from "./components/concept-tree";
import ConceptA from "./concepts/concept-a";
import ConceptB from "./concepts/concept-b";
import ConceptC from "./concepts/concept-c";
import ConceptD from "./concepts/concept-d";
import ConceptE from "./concepts/concept-e";
import ConceptF from "./concepts/concept-f";
import ConceptG from "./concepts/concept-g";
import ConceptH from "./concepts/concept-h";
import ConceptI from "./concepts/concept-i";
import ConceptJ from "./concepts/concept-j";
import ConceptK from "./concepts/concept-k";
import ConceptL from "./concepts/concept-l";
import ConceptM from "./concepts/concept-m";
import ConceptN from "./concepts/concept-n";
import ConceptO from "./concepts/concept-o";

const CONCEPTS: Record<ConceptKey, React.ComponentType> = {
	a: ConceptA,
	b: ConceptB,
	c: ConceptC,
	d: ConceptD,
	e: ConceptE,
	f: ConceptF,
	g: ConceptG,
	h: ConceptH,
	i: ConceptI,
	j: ConceptJ,
	k: ConceptK,
	l: ConceptL,
	m: ConceptM,
	n: ConceptN,
	o: ConceptO,
};

function App() {
	const [concept, setConcept] = useState<ConceptKey>("d");
	const Component = CONCEPTS[concept];

	return (
		<>
			<ConceptTree
				selected={concept}
				onSelect={(key) => setConcept(key as ConceptKey)}
			/>
			{Component && <Component />}
		</>
	);
}

export default App;
