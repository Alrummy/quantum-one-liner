const fs = require('fs');
const path = require('path');

// The joke: entanglement framed as a relationship dispute — neither qubit is "the problem"
// until a measurement forces the superposition to pick a side.
const text = "My qubits went to couples therapy: they're still entangled, they just can't agree on which one of them is the problem — and until you measure them, both of them are right.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'entry.txt'), text + '\n', 'utf8');
