// The floors of the building, bottom first. The page and the server both use this file.

/** Chrome's decision model takes up to 26 options in one question. Every floor is an option. */
export const MAX_FLOORS = 26;

/** Chrome reads up to 200 characters of an option. The floor's number, name and description share them. */
export const NAME_MAX = 30;
export const DESCRIPTION_MAX = 150;

/**
 * Gives every floor its number and the id the models answer with.
 * Both come from the floor's place in the building.
 *
 * @param floors - The saved floors: [ { name, description, closed } ].
 * @returns The same floors with `number` (1 at the street) and `id` (like 'floor_3').
 */
export function numbered( floors ) {
	return floors.map( ( floor, index ) => ( {
		...floor,
		number: index + 1,
		id: `floor_${index + 1}`,
	} ) );
}
