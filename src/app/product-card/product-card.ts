import { Component,Input,Output,EventEmitter } from '@angular/core';
import { NgClass,NgStyle,CurrencyPipe,DecimalPipe,UpperCasePipe} from '@angular/common';
import { Highlight } from '../directives/highlight';
import { ShortTextPipe } from '../pipes/short-text-pipe';

@Component({
  selector: 'app-product-card',
  imports: [NgClass,NgStyle,Highlight,UpperCasePipe,CurrencyPipe,DecimalPipe,ShortTextPipe],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
  standalone:true
})
export class ProductCard {
 @Input() productName : string = '';
 @Input() price : number =0 ;
 @Input() imageUrl : string = '';
 @Input() inStock : boolean = true;
 @Input() description : string = '';

 quantity : number = 1;
 @Output()addToCart = new EventEmitter<{ name:string; qty: number}>();

  showFullDescription = false ;
  toggleDescription(){
    this.showFullDescription = !this.showFullDescription;
  }
 
  readonly usdToLkr = 320;
  get priceInLkr(){
    return this.price * this.usdToLkr;
  }

  get totalInLkr(){
    return (this.price + 50) * this.usdToLkr;
  }
  
  notifyAddToCart(qty:string): void {
  this.addToCart.emit
  ({ name: this.productName,
     qty: this.quantity
  });
   this.quantity ++;
 }

}
 
 