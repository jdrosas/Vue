import heroes, { type Owner } from "../data/heroes";

export const getHeroById = (id: number) => {
  return heroes.find((hero) => hero.id === id);
};

export const getHeroesByOwner = (owner: Owner) => {
  return heroes.filter((o) => o.owner === owner);
};

// console.log(getHeroesByOwner("Marvel"));
