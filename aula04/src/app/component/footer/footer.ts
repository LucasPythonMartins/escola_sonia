import { Component } from '@angular/core';
import { DateTime } from 'luxon';

@Component({
  imports: [],
  selector: 'app-footer',
  styleUrl: './footer.css',
  templateUrl: './footer.html',
})
export class Footer {
  local_data: string;

  constructor() {
    this.local_data = DateTime.now().toFormat('dd/mm/yyyy');
  }

}
