import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-subir-convocatoria',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './subir-convocatoria.html',
  styleUrls: ['./subir-convocatoria.css', '../admin-menu.css']
})
export class SubirConvocatoria {}