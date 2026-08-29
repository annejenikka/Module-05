import { Component,Input, Output,EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
@Component({
  imports: [FormsModule],
  selector: 'app-navbar',
  standalone: true,
  styleUrl: './navbar.css',
  templateUrl: './navbar.html',
})
export class Navbar {
  @Input() cartCount : number = 0;

  searchTerm : string = '';
  @Output() searchChange = new EventEmitter<string>();

  onSearchChange(event:Event){
    this.searchChange.emit(this.searchTerm);
  }
  
  clearSearch(): void{
    this.searchTerm ='';
    this.searchChange.emit('');
  }

}
