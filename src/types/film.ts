export interface Film {
  id: string;
  title: string;
  movie_banner: string;
  description: string;
  director: string;
  producer: string;
  release_date: string; // a API retorna como string
  rt_score: string;     // idem
}