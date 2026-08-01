import { Component, inject, OnInit, signal } from '@angular/core';
import { Footer } from './layout/footer/footer';
import { ItemService } from './core/services/item.service';
import { Header } from './layout/header/header';

@Component({
  selector: 'app-root',
  imports: [Header, Footer],
  templateUrl: './app.component.html',
  styleUrls: ['./app.css'],
})
export class AppComponent implements OnInit {
  protected readonly title = signal('Menu-Qr');
  private itemService  = inject(ItemService)

  async ngOnInit() {

    const { data, error } = await this.itemService .getItems();

    if(error){
      console.error(error);
      return
    }

    console.log(data)
  }
}
