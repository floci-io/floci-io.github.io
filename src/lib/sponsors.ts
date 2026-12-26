/** sponsors.json labels carry a medal emoji; pages show the plain tier name. */
export const tierName = (label: string) => label.replace(/^[^\p{L}]+/u, '');
