import { useState } from "react";
import type { ConceptKey } from "./components/concept-tree";
import { ConceptTree } from "./components/concept-tree";
import ConceptA from "./concepts/concept-a";
import ConceptB from "./concepts/concept-b";
import ConceptC from "./concepts/concept-c";

const CONCEPTS: Record<ConceptKey, React.ComponentType> = {
	a: ConceptA,
	b: ConceptB,
	c: ConceptC,
};

function App() {
	const [concept, setConcept] = useState<ConceptKey>("a");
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
