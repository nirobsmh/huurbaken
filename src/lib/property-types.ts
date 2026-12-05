/**
 * The kinds of property Huurbaken buys. The keys are shared by the home page tiles and the
 * lead form: `/sell?type=building` opens the form with that type already chosen.
 */
export const propertyTypes = ["apartment", "house", "building", "portfolio"] as const;

export type PropertyType = (typeof propertyTypes)[number];

export function isPropertyType(value: unknown): value is PropertyType {
  return typeof value === "string" && (propertyTypes as readonly string[]).includes(value);
}
