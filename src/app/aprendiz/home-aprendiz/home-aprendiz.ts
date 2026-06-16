import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-home-aprendiz',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home-aprendiz.html',
  styleUrls: ['./home-aprendiz.css']
})


export class HomeAprendiz {
  nombre = "Camila Orozco";

  constructor(public router: Router) {}

  VerConvocatorias() {
    this.router.navigate(['aprendiz/informacion-convocatorias']);
  }
}




