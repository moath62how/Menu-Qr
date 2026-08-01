import { Component, inject, OnInit, signal } from '@angular/core';
import { Footer } from './layout/footer/footer';
import { ItemService } from './core/services/item.service';
import { Header } from './layout/header/header';
import { Navbar } from './layout/navbar/navbar';

@Component({
  selector: 'app-root',
  imports: [Navbar, Footer],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent  {
  protected readonly title = signal('Menu-Qr');
  // private itemService  = inject(ItemService)

  // async ngOnInit() {

  //   const { data, error } = await this.itemService .getItems();

  //   if(error){
  //     console.error(error);
  //     return
  //   }

  //   console.log(data)
  // }
}
