import type { Film } from "../types/film";

const BASE_URL = "https://ghibliapi.vercel.app";

export async function getFilms(): Promise<Film[]> {
  const res = await fetch(`${BASE_URL}/films`);
  if (!res.ok) throw new Error("Erro ao buscar filmes");
  const films: Film[] = await res.json();

  return films
    .sort((a, b) => a.title.localeCompare(b.title))
    .slice(0, 10);
}

export async function getFilmById(id: string): Promise<Film> {
  const res = await fetch(`${BASE_URL}/films/${id}`);
  if (!res.ok) throw new Error("Erro ao buscar filme");
  return res.json();
}