import { AsyncPipe, JsonPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { environment } from '../../environments/environment';
import { Curso } from '../modelo/curso';

@Component({
  selector: 'app-zona',
  imports: [ AsyncPipe, JsonPipe ],
  templateUrl: './zona.html',
  styleUrl: './zona.css',
})
export class Zona implements OnInit {

  reloj = 0;

  private httpClient = inject(HttpClient);
  cursos:Curso[] = [];

  x = this.getCursos().subscribe(result => this.cursos = result);
  cursos$ = this.getCursos();


  ngOnInit(): void {
    setInterval(() => this.reloj++, 1000);
  }


  getCursos() {
    return this.httpClient
        .get<Curso[]>(environment.CursosEP);
  }
}
