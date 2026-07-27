
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

interface Aprendiz {
  orden: number;
  puntuacion: number;
  numeroIdentidad: string;
  nombreCompleto: string;
  status: 'A revisar' | 'Adjudicado' | 'No adjudicado' | 'En proceso';
  accionAbierta?: boolean;
}



export class MiComponenteComponent {

constructor(private router: Router) {}

  navegar(event: Event): void {
    // Código aquí
  }

}



@Component({
  selector: 'app-listado-aprendices',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './listado-aprendices.html',
  styleUrls: ['./listado-aprendices.css', '../admin-menu.css'],
})
export class ListadoAprendices {
  constructor(private router: Router) {}
  navegar(event: Event): void {
  const select = event.target as HTMLSelectElement;

  switch (select.value) {
    case 'transporte':
      this.router.navigate(['/formularios/transporte']);
      break;

    case 'alimentacion':
      this.router.navigate(['/formularios/alimentacion']);
      break;
  }
}

  aprendicesInscritos: number = 340;
  adjudicados: number = 120;

  ordenSeleccionado: string = '';

  aprendices: Aprendiz[] = [
    { orden: 1, puntuacion: 98, numeroIdentidad: '1144567890', nombreCompleto: 'Alica Smith', status: 'Adjudicado' },
    { orden: 2, puntuacion: 95, numeroIdentidad: '1098765432', nombreCompleto: 'Carlos Pérez', status: 'A revisar' },
    { orden: 3, puntuacion: 92, numeroIdentidad: '1102345678', nombreCompleto: 'Mariana Gómez', status: 'En proceso' },
    { orden: 4, puntuacion: 88, numeroIdentidad: '1190876543', nombreCompleto: 'Andrés Torres', status: 'No adjudicado' },
    { orden: 5, puntuacion: 85, numeroIdentidad: '1023456789', nombreCompleto: 'Laura Ramírez', status: 'Adjudicado' },
    { orden: 6, puntuacion: 80, numeroIdentidad: '1076543210', nombreCompleto: 'Juan Rodríguez', status: 'En proceso' },
    { orden: 7, puntuacion: 76, numeroIdentidad: '1134567892', nombreCompleto: 'Daniela Castro', status: 'A revisar' },
    { orden: 8, puntuacion: 70, numeroIdentidad: '1056781234', nombreCompleto: 'Felipe Mendoza', status: 'No adjudicado' }
  ];

  aprendicesOriginal: Aprendiz[] = [];

  
  ngOnInit(): void {
    // Guardamos el orden original (orden de inscripción)
    this.aprendicesOriginal = [...this.aprendices].map(a => ({ ...a }));
  }

  toggleAcciones(index: number): void {
    this.aprendices.forEach((a, i) => {
      a.accionAbierta = (i === index) ? !a.accionAbierta : false;
    });
  }

  ejecutarAccion(accion: string, aprendiz: Aprendiz): void {
    switch (accion) {
      case 'ver':
        this.verFormulario(aprendiz);
        break;
      case 'eliminar':
        this.eliminarAprendiz(aprendiz);
        break;
      case 'escribir':
        this.escribirAprendiz(aprendiz);
        break;
    }
    aprendiz.accionAbierta = false;
  }

  verFormulario(aprendiz: Aprendiz): void {
    console.log('Ver formulario de:', aprendiz);
    alert(`Abriendo formulario de ${aprendiz.nombreCompleto}`);
  }

  eliminarAprendiz(aprendiz: Aprendiz): void {
    console.log('Eliminar aprendiz:', aprendiz);
    this.aprendices = this.aprendices.filter(a => a.numeroIdentidad !== aprendiz.numeroIdentidad);
    this.aprendicesInscritos--;
  }

  escribirAprendiz(aprendiz: Aprendiz): void {
    console.log('Escribir a aprendiz:', aprendiz);
    alert(`Abriendo chat con ${aprendiz.nombreCompleto}`);
  }

  filtrar(): void {
    switch (this.ordenSeleccionado) {
      case 'mayor':
        this.aprendices.sort((a, b) => b.puntuacion - a.puntuacion);
        break;
      case 'menor':
        this.aprendices.sort((a, b) => a.puntuacion - b.puntuacion);
        break;
      case 'inscripcion':
        this.aprendices.sort((a, b) => {
          const idxA = this.aprendicesOriginal.findIndex(x => x.numeroIdentidad === a.numeroIdentidad);
          const idxB = this.aprendicesOriginal.findIndex(x => x.numeroIdentidad === b.numeroIdentidad);
          return idxA - idxB;
        });
        break;
      default:
        break;
    }
    // Reasignamos el número de orden visual según la nueva posición
    this.aprendices.forEach((a, i) => a.orden = i + 1);
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'Adjudicado': return 'status-adjudicado';
      case 'A revisar': return 'status-revisar';
      case 'En proceso': return 'status-proceso';
      case 'No adjudicado': return 'status-no-adjudicado';
      default: return '';
    }
  }
}