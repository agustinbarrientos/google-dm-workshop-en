// The rules of the elevator. The model picks a floor. Whether the elevator goes there depends on these rules.

/**
 * Applies the rules of the elevator to a model's answer.
 *
 * @param answer - What the model answered: { id, label, confidence, probabilities }.
 * @param floors - The floors of the building: [ { id, number, name, description, closed } ].
 * @param threshold - How sure the model has to be, from 0 to 1.
 * @returns The floor the elevator goes to, or nothing when it stays where it is.
 */
export function plan( answer, floors, threshold ) {
	const floor = floors.find( ( one ) => one.id === answer.label );

	// You write the rules here in the workshop. Until then the elevator goes to any floor the model picks.

	return floor;
}
