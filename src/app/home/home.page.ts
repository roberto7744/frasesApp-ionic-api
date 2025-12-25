import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { TriviaService } from '../services/trivia.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, IonicModule],
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage {

  pregunta: any;
  respuestas: string[] = [];
  mensaje = '';
  respondido = false;

  constructor(private triviaService: TriviaService) {
    this.cargarPregunta();
  }

  cargarPregunta() {
    this.triviaService.getPregunta().subscribe((data: any) => {
      this.pregunta = data.results[0];

      this.respuestas = [
        this.pregunta.correct_answer,
        ...this.pregunta.incorrect_answers
      ].sort(() => Math.random() - 0.5);

      this.mensaje = '';
      this.respondido = false;
    });
  }

  responder(respuesta: string) {
    this.respondido = true;

    if (respuesta === this.pregunta.correct_answer) {
      this.mensaje = '✅ ¡Respuesta Correcta!';
    } else {
      this.mensaje = '❌ Respuesta Incorrecta';
    }
  }
}
