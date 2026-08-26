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
  searchTerm = signal ('');

  onAddToCart(item:{name:string; qty:number}): void {
     this.cartCount.update((count) => count + item.qty);
     console.log('App Cart Count:',this.cartCount());
    }
    onSearchChange(term: string){
      this.searchTerm.set(term);
    }
  
}
