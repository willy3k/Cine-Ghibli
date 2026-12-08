import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getFilmById } from "../services/api";
import type { Film } from "../types/film";

export function FilmDetails() {
  const { id } = useParams<{ id: string }>();
  const [film, setFilm] = useState<Film | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (id) {
      getFilmById(id)
        .then(setFilm)
        .catch(() => setError("Não foi possível carregar os detalhes deste filme."));
    }
  }, [id]);

  if (error) {
    return (
      <main className="grid min-h-screen place-items-center bg-[#101613] px-6 text-[#f4f0e6]">
        <div className="text-center">
          <p role="alert" className="mb-6 text-[#e7b6a8]">{error}</p>
          <Link to="/" className="text-[#d6a85f] underline underline-offset-4 hover:text-[#f0c77e]">
            ← Voltar para a coleção
          </Link>
        </div>
      </main>
    );
  }

  if (!film) {
    return (
      <main className="grid min-h-screen place-items-center bg-[#101613] text-[#b8c2b9]">
        <p>Carregando filme...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#101613] text-[#f4f0e6]">
      <section className="relative isolate min-h-[34rem] overflow-hidden">
        <img
          src={film.movie_banner}
          alt=""
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#101613] via-[#101613]/85 to-[#101613]/30" />
        <div className="mx-auto flex min-h-[34rem] max-w-7xl flex-col justify-between px-6 py-8 lg:px-10">
          <Link
            to="/"
            className="w-fit rounded-full border border-white/20 bg-black/20 px-4 py-2 text-sm text-white backdrop-blur transition hover:border-[#d6a85f] hover:text-[#f0c77e]"
          >
            ← Voltar para a coleção
          </Link>
          <div className="max-w-3xl pb-8">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#d6a85f]">
              Studio Ghibli · {film.release_date}
            </p>
            <h1 className="font-serif text-5xl leading-tight sm:text-6xl lg:text-7xl">{film.title}</h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-[#e2e2d9] sm:text-lg">
              {film.description}
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-6 py-12 sm:grid-cols-3 lg:px-10 lg:py-16">
        <div className="border-t border-white/15 pt-4">
          <p className="text-xs uppercase tracking-[0.2em] text-[#89958b]">Direção</p>
          <p className="mt-2 font-serif text-xl">{film.director}</p>
        </div>
        <div className="border-t border-white/15 pt-4">
          <p className="text-xs uppercase tracking-[0.2em] text-[#89958b]">Produção</p>
          <p className="mt-2 font-serif text-xl">{film.producer}</p>
        </div>
        <div className="border-t border-white/15 pt-4">
          <p className="text-xs uppercase tracking-[0.2em] text-[#89958b]">Nota Rotten Tomatoes</p>
          <p className="mt-2 font-serif text-xl text-[#d6a85f]">{film.rt_score}%</p>
        </div>
      </section>
    </main>
  );
}