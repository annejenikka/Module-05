import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProductList } from './product-list/product-list';
import { Navbar } from './navbar/navbar';

@Component({
  imports: [RouterOutlet,
  ProductList,
  Navbar],
  selector: 'app-root',
  standalone:true,
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Angular1');
  cartCount = signal (0);

  onAddToCart(): void {
     this.cartCount.update(count => count + 1);
     console.log('App Cart Count:',this.cartCount());
  }
}
