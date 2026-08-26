import { Component,Input,Output,EventEmitter } from '@angular/core';

@Component({
  selector: 'app-product-card',
  imports: [],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
  standalone:true
})
export class ProductCard {
 @Input() productName : string = '';
 @Input() price : number =0 ;
 @Input() imageUrl : string = '';
 @Input() inStock : boolean = true;

 quantity : number = 1;
 @Output()addToCart = new EventEmitter<{ name:string; qty: number}>();
  

  notifyAddToCart(qty:string): void {
  this.addToCart.emit
  ({ name: this.productName,
     qty: this.quantity
  });
   this.quantity ++;
 }
}
 
 