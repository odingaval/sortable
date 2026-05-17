const URL =
  "https://rawcdn.githack.com/akabab/superhero-api/0.2.0/api/all.json";

export async function fetchHeroes() {
  try {
    const response = await fetch(URL);

    if (!response.ok) {
      throw new Error("Failed to fetch heroes");
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error(error);
    return [];
  }
}
