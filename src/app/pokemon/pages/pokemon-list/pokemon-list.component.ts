import { Component, OnInit } from '@angular/core';

import { Pokemon } from '../../models/pokemon.model';

import { PokemonService } from '../../../core/services/pokemon.service';

@Component({
  selector: 'app-pokemon-list',
  templateUrl: './pokemon-list.component.html',
  styleUrls: ['./pokemon-list.component.scss']
})
export class PokemonListComponent implements OnInit {

  pokemons: Pokemon[] = [];

  loading = false;

  error = '';

  offset = 0;

  totalPokemons = 0;

  constructor(private pokemonService: PokemonService) { }

  ngOnInit(): void {

    this.cargarPokemons();

  }

  cargarPokemons(): void {

    this.loading = true;

    this.error = '';

    this.pokemonService.getPokemons(this.offset)

      .subscribe({

        next: (response) => {

          this.pokemons = response.pokemons;

          this.totalPokemons = response.total;

          this.loading = false;

        },

        error: () => {

          this.error = 'No fue posible cargar la información.';

          this.loading = false;

        }

      });

  }

  siguiente(): void {

    if (this.offset + 20 < this.totalPokemons) {

      this.offset += 20;

      this.cargarPokemons();

    }

  }

  anterior(): void {

    if (this.offset > 0) {

      this.offset -= 20;

      this.cargarPokemons();

    }

  }

}