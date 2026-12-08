import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getFilms } from "../services/api";
import type { Film } from "../types/film";

export function Home() {
  const [films, setFilms] = useState<Film[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getFilms()
      .then(setFilms)
      .catch(() => setError("Não foi possível carregar os filmes. Tente novamente mais tarde."))
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <main className="min-h-screen bg-[#101613] text-[#f4f0e6]">
      <header className="border-b border-white/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          <Link to="/" className="flex items-center gap-3" aria-label="Cine Ghibli, início">
            <span className="grid size-10 place-items-center rounded-full bg-[#d6a85f] text-lg text-[#172019]">
              ✦
            </span>
            <span className="font-serif text-xl tracking-wide">Cine Ghibli</span>
          </Link>
          <span className="hidden text-xs font-medium uppercase tracking-[0.25em] text-[#b8c2b9] sm:block">
            Uma coleção de histórias
          </span>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 pb-16 pt-16 lg:px-10 lg:pb-24 lg:pt-24">
        <div className="mb-12 max-w-2xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#d6a85f]">
            Animação que fica com você
          </p>
          <h1 className="font-serif text-5xl leading-tight tracking-tight sm:text-6xl lg:text-7xl">
            Histórias para <span className="text-[#d6a85f]">revisitar.</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-[#b8c2b9] sm:text-lg">
            Explore mundos extraordinários e conheça os filmes do Studio Ghibli.
          </p>
        </div>

        <div className="mb-6 flex items-end justify-between border-b border-white/10 pb-4">
          <h2 className="font-serif text-2xl sm:text-3xl">A coleção</h2>
          {!isLoading && !error && (
            <span className="text-sm text-[#b8c2b9]">{films.length} filmes</span>
          )}
        </div>

        {isLoading ? (
          <p className="py-16 text-center text-[#b8c2b9]">Carregando filmes...</p>
        ) : error ? (
          <p role="alert" className="rounded-xl border border-red-300/20 bg-red-300/10 p-5 text-red-100">
            {error}
          </p>
        ) : (
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {films.map((film) => (
              <li key={film.id}>
                <Link
                  to={`/films/${film.id}`}
                  className="group block overflow-hidden rounded-2xl border border-white/10 bg-[#19211c] transition duration-300 hover:-translate-y-1 hover:border-[#d6a85f]/50 hover:shadow-2xl hover:shadow-black/30 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d6a85f]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#26322a]">
                    <img
                      src={film.movie_banner}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                    <span className="absolute bottom-4 left-4 rounded-full border border-white/30 bg-black/30 px-3 py-1 text-xs text-white backdrop-blur-sm">
                      {film.release_date}
                    </span>
                  </div>
                  <div className="flex min-h-24 items-center justify-between gap-4 p-5">
                    <h3 className="font-serif text-xl leading-snug">{film.title}</h3>
                    <span className="text-xl text-[#d6a85f] transition-transform group-hover:translate-x-1" aria-hidden="true">
                      →
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <footer className="border-t border-white/10 px-6 py-6 text-center text-sm text-[#89958b]">
        Feito para quem acredita que toda boa história merece ser revisitada.
      </footer>
    </main>
  );
}