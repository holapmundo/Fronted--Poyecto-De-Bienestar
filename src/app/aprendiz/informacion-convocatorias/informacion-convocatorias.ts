import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-info-convocatoria',
  standalone: true,
  imports:[RouterLink],
  templateUrl: './informacion-convocatorias.html',
  styleUrls: ['./informacion-convocatorias.css']
})
export class InfoConvocatoriaComponent {

  constructor(private router: Router){}

  volver(){
    this.router.navigate(['formularios/menu-form']);
  }

  

}

