import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home-aprendiz',
  standalone: true,
  imports:[RouterLink],
  templateUrl: './home-aprendiz.html',
  styleUrls: ['./home-aprendiz.css']
})
export class HomeAprendizComponent {
  nombre = "Camila Orozco";
}