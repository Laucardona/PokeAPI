import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { Observable, forkJoin, throwError } from 'rxjs';
import { switchMap, map, catchError, shareReplay } from 'rxjs/operators';

import {
  Pokemon,
  PokemonResponse
} from '../../pokemon/models/pokemon.model';

@Injectable({
  providedIn: 'root'
})
export class PokemonService {

  private apiUrl = 'https://pokeapi.co/api/v2/pokemon';

  constructor(private http: HttpClient) {}

  getPokemons(offset: number = 0): Observable<Pokemon[]> {

    return this.http
      .get<PokemonResponse>(`${this.apiUrl}?limit=20&offset=${offset}`)
      .pipe(

        switchMap(response => {

          const requests = response.results.map(item =>
            this.http.get<Pokemon>(item.url)
          );

          return forkJoin(requests);

        }),

        map(pokemons => pokemons),

        shareReplay(1),

        catchError(error => {

          console.error('Error al obtener Pokémon', error);

          return throwError(() => error);

        })

      );

  }

}