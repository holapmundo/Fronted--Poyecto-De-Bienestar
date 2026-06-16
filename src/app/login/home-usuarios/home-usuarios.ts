import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home-usuarios',
  standalone: true,
  imports: [],
  templateUrl: './home-usuarios.html',
  styleUrls: ['./home-usuarios.css'],
})
export class HomeUsuarios {

  rolSeleccionado = 'admin';

  constructor(private router: Router) {}

  seleccionarRol(rol: string) {
    this.rolSeleccionado = rol;
  }

 //AQUI HACEMOS LAS RUTAS DE NAVEGACION DE LOS BOTONES

 ingresar() {
  if (this.rolSeleccionado === 'aprendiz') {
    this.router.navigate(['aprendiz/home-aprendiz']);
  } else {
    this.router.navigate(['administrador/home-admin']);
  }
}
}

// ingresar() {
    //if (this.rolSeleccionado === 'aprendiz') {
      //this.router.navigate(['/aprendiz/home-aprendiz']);
    //} else {
      //this.router.navigate(['/administrador/home-admin']);
    //}
  //}
  //}


