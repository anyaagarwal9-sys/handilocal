import { expect, test } from "bun:test";
import { creators } from "../src/data/creators";

test("adds exactly 33 individually addressable new profiles without replacing existing people", () => {
  const added = creators.filter((creator) => creator.id >= 24 && creator.id <= 56);
  expect(added).toHaveLength(33);
  expect(creators.filter((creator) => creator.id < 24)).toHaveLength(21);
  expect(new Set(creators.map((creator) => creator.id)).size).toBe(creators.length);
  expect(new Set(creators.map((creator) => creator.slug)).size).toBe(creators.length);
});

test("names the new profiles with the supplied names, keeping their ids", () => {
  const names = creators
    .filter((creator) => creator.id >= 25 && creator.id <= 54)
    .map((creator) => creator.name);

  expect(names).toEqual([
    "Rubani Vasisht",
    "Richa Jain",
    "Neelam Maheshwari",
    "Preeti Kedia",
    "Anjali Valecha",
    "Shazia Parveen",
    "Neera Rangra",
    "Bushra Seher",
    "Aakash",
    "Hina Rustam",
    "Mahesh Kumar",
    "Sanu Khan",
    "Annu Jain",
    "Deepak",
    "Sachin",
    "Ashok Bhatt",
    "Pooja",
    "Arti",
    "Ambika Devi",
    "Sanjay",
    "Jeet",
    "Pooja",
    "Jyoti",
    "Harish Sachdev",
    "Deepika Vij",
    "Rakhi Goyal",
    "Guneet",
    "Shruti Khanna",
    "Niharika",
    "Kanica Soni",
  ]);
});

test("gives people who share a name their own profile address", () => {
  const poojas = creators.filter((creator) => creator.name === "Pooja");
  expect(poojas.map((creator) => creator.slug)).toEqual(["pooja", "pooja-2"]);
});
