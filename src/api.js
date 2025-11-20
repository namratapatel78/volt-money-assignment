const API_TOKEN = "41b9844a21d6a167044a1d96798cfad6";
const BASE_URL = `https://www.superheroapi.com/api.php/${API_TOKEN}`;

export async function searchHeroes(name, signal) {
  const url = `${BASE_URL}/search/${encodeURIComponent(name)}`;

  const res = await fetch(url, { signal });

  if (!res.ok) {
    throw new Error("Network error");
  }

  const data = await res.json();

  if (data.response === "error") {
    return [];
  }

  return (data.results || []).map((hero) => ({
    id: hero.id,
    name: hero.name,
    image: hero.image?.url || "",
    powerstats: hero.powerstats || {},
    biography: hero.biography || {},
  }));
}
