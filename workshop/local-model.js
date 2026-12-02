// EmbeddingGemma, the decision model that runs on this computer inside Chrome.
// This file runs in the browser. Nothing the person says leaves the computer.

/**
 * Sends a phrase to Chrome's decision model and returns its answer.
 *
 * @param phrase - What the person said, like "My tooth hurts".
 * @param allFloors - Every floor of the building: [ { id, number, name, description, closed } ].
 * @returns The answer: { id, label, confidence, probabilities }.
 */
export async function decide( phrase, allFloors ) {
	// You write this function in the workshop.
}
