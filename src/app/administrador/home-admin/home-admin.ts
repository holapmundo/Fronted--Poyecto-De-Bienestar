import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  
  selector: 'app-home-admin',
  standalone: true,
  imports:[RouterLink],
  templateUrl: './home-admin.html',
  styleUrls: ['./home-admin.css', '../admin-menu.css']
})
export class HomeAdmin {}