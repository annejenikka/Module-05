import { Component,Input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-navbar',
  standalone: true,
  styleUrl: './navbar.css',
  templateUrl: './navbar.html',
})
export class Navbar {
  @Input() cartCount : number = 0;
}
