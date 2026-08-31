import { Component,Input, Output,EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../service/product-service';
@Component({
  imports: [FormsModule],
  selector: 'app-navbar',
  standalone: true,
  styleUrl: './navbar.css',
  templateUrl: './navbar.html',
})
export class Navbar {
  cartCount: number = 0;
  searchTerm : string = '';

  @Output() searchChange = new EventEmitter<string>();

  constructor(private productService:ProductService){ 
    this.cartCount = this.productService.getCart().length;
  }

  onSearchChange(event:Event){
    this.searchChange.emit(this.searchTerm);
  }
  
  clearSearch(): void{ 
    this.searchTerm ='';
    this.searchChange.emit('');
  }

}
