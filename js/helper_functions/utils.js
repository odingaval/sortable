export const columns = [
  { key: "image", label: "Icon" },
  { key: "name", label: "Name" },
  { key: "fullName", label: "Full Name" },
  { key: "intelligence", label: "Intelligence" },
  { key: "strength", label: "Strength" },
  { key: "speed", label: "Speed" },
  { key: "durability", label: "Durability" },
  { key: "power", label: "Power" },
  { key: "combat", label: "Combat" },
  { key: "race", label: "Race" },
  { key: "gender", label: "Gender" },
  { key: "height", label: "Height" },
  { key: "weight", label: "Weight" },
  { key: "birthPlace", label: "Place of Birth" },
  { key: "alignment", label: "Alignment" }
];


export function getHeroValue(hero, key) {
  switch (key) {
    case "image":
      return hero.images.xs;
    case "name":
      return hero.name;
    case "fullName":
      return hero.biography.fullName;
    case "intelligence":
      return hero.powerstats.intelligence;
    case "strength":
      return hero.powerstats.strength;
    case "speed":
      return hero.powerstats.speed;
    case "durability":
      return hero.powerstats.durability;
    case "power":
      return hero.powerstats.power;
    case "combat":
      return hero.powerstats.combat;
    case "race":
      return hero.appearance.race;
    case "gender":
      return hero.appearance.gender;
    case "height":
      return hero.appearance.height[1];
    case "weight":
      return hero.appearance.weight[1];
    case "birthPlace":
      return hero.biography.placeOfBirth;
    case "alignment":
      return hero.biography.alignment;
    default:
      return "-";
  }
}
