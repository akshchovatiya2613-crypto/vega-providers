const SERVER = "http://192.168.1.50:8080";

export async function getPosts({ filter, page, signal }: any) {
  const res = await fetch(`${SERVER}${filter}?page=${page}`, { signal });
  const json = await res.json();
  return json.items.map((x: any) => ({ title: x.title, link: `${SERVER}/item/${x.id}`, image: x.poster }));
}

export async function getSearchPosts({ searchQuery, page, signal }: any) {
  const res = await fetch(`${SERVER}/find?q=${encodeURIComponent(searchQuery)}&page=${page}`, { signal });
  const json = await res.json();
  return json.items.map((x: any) => ({ title: x.title, link: `${SERVER}/item/${x.id}`, image: x.poster }));
}
