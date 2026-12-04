import { Component } from '@angular/core';

/**Criando nosso Type, tem a mesma função da interface */
type aluno = {
  id: number;
  nome: string;
  endereco: string;
  curso: string;
  aprovacao: boolean;
  ucs: string[];
};

@Component({
  imports: [],
  selector: 'app-array',
  styleUrl: './array.css',
  templateUrl: './array.html',
})
export class Array {
  numero: number = 40;
  //***Queremos o prédio números */
  numeros: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 1000];

  /**var de string */
  localstring: string = 'Mariza';
  /**Queremos o prédio de string */
  localstrings: string[] = [
    'Mariza',
    'Roberta',
    'Carlos',
    'Nuno',
    'Mario',
    'Ivone',
    '5000',
    'Tony',
  ];

  /**Variável do tipo objeto,no backend usamos a palavra *NEW* */
  lucas: aluno = {
    id: 1000,
    nome: 'Lucas',
    endereco: 'Porto',
    curso: 'nível04',
    aprovacao: true,
    ucs: ['uc02832', 'uc00622', 'uc00606'],
  };

  luciana: aluno = {
    id: 1000,
    nome: 'Luciana',
    endereco: 'Braga',
    curso: 'nível04',
    aprovacao: true,
    ucs: ['uc02832', 'uc00622', 'uc00606'],
  };

  /** Lista Array(erroneamente) */
  alunos: aluno[] = [
    {
      id: 1000,
      nome: 'Lucas',
      endereco: 'Porto',
      curso: 'nível04',
      aprovacao: true,
      ucs: ['uc02832', 'uc00622', 'uc00606'],
    },
    {
      id: 1001,
      nome: 'Luciana',
      endereco: 'Braga',
      curso: 'nível04',
      aprovacao: true,
      ucs: ['uc02832', 'uc00622', 'uc00606'],
    },
    this.lucas,
    this.luciana,
  ];

  constructor() {
    console.log(this.numeros[0]);
    console.log(this.numeros[9]);
    //console.log(this.numeros[10]); não existe no array, vai dar undefined
    for (let i = 0; i < this.numeros.length; i++) {
      //const element = this.numeros[i];
      //console.log("Meu andar(indice): ", i, "Meu prédio de número: ", element);
      console.log('Meu andar(indice): ', i, 'Meu prédio de número: ', this.numeros[i]);
    }
    console.log('*****************');
    console.log(this.localstrings[7]);

    for (let i = 0; i < this.localstrings.length; i++) {
      const aluno = this.localstrings[i];
      console.log('O aluno de número:', i, 'é o aluno: ', aluno);
    }
  } // Fim do construtor.
} // Fim da classe(objeto)Array.
