export interface IFilmmaker {
  id: number;
  full_name: string;
}

export interface IFilmmakersResponse {
  producers?: IFilmmaker[];
  directors?: IFilmmaker[];
  scriptwriters?: IFilmmaker[];
}

export type TFilmmakerType = 'director' | 'producer' | 'scriptwriter';

export interface IFilmmakersParams {
  full_name?: string;
  limit?: number;
}

export type FilmmakerTypeToKey = {
  director: 'directors';
  producer: 'producers';
  scriptwriter: 'scriptwriters';
};
