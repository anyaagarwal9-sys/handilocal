import { expect, test } from "bun:test";
import { creators } from "../src/data/creators";

test("adds exactly 33 individually addressable new profiles without replacing existing people", () => {
  const added = creators.filter((creator) => creator.id >= 24 && creator.id <= 56);
  expect(added).toHaveLength(33);
  expect(creators.filter((creator) => creator.id < 24)).toHaveLength(21);
  expect(new Set(creators.map((creator) => creator.id)).size).toBe(creators.length);
  expect(new Set(creators.map((creator) => creator.slug)).size).toBe(creators.length);
});