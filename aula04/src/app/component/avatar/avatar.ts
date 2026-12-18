import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-avatar',
  styleUrl: './avatar.css',
  templateUrl: './avatar.html',
})
export class Avatar {
  nome: string = 'Lucas';
  local_image: string = ''; /*Variável do tipo string e não tem nada. */
  sign_out() {
    console.log('Deslogou...');
  }
}
