import { Component,OnInit,OnChanges,OnDestroy,SimpleChanges,Output,EventEmitter, Input} from '@angular/core';
 import { ProductCard } from '../product-card/product-card';
import { DatePipe } from '@angular/common';
import {Product,ProductService} from '../service/product-service';

@Component({
  imports: [ProductCard,DatePipe],
  selector: 'app-product-list',
  standalone: true,  
  styleUrl: './product-list.css',
  templateUrl: './product-list.html',
})
export class ProductList  implements OnInit,OnChanges,OnDestroy{ 
  readonly today = new Date ();
 
  
  constructor(private productService: ProductService){}

   
  ngOnInit(): void {
    console.log('Product Card initialized');
  }
  ngOnChanges(): void{
    console.log('ProductCName changed');
  }
  ngOnDestroy(): void{
    console.log('Product Card Destroyed');
  }

  @Input() searchTerm : string ='';

  get products(): Product[] {
  return this.productService.getProducts();
    }   

  get filteredProducts():Product[]{
    return this.productService.searchProducts(this.searchTerm);
  }
}
