import { Component } from '@angular/core';
import { Router } from '@angular/router';

interface Produto {
  id: number;
  nome: string;
  preco: number;
  descricao: string;
  emEstoque: boolean;
}

@Component({
  selector: 'app-produtos',
  templateUrl: './produtos.component.html',
  styleUrls: ['./produtos.component.css']
})
export class ProdutoComponent {
  produtos: Produto[] = [
    { id: 1, nome: 'Camiseta Angular', preco: 59.9, descricao: 'Camiseta estilosa do Angular', emEstoque: true },
    { id: 2, nome: 'Caneca Dev', preco: 39.9, descricao: 'Caneca para programadores', emEstoque: false },
    { id: 3, nome: 'Adesivo TypeScript', preco: 9.9, descricao: 'Adesivo top pro seu notebook', emEstoque: true }
  ];

  constructor(private router: Router) {}

  verDetalhes(id: number) {
    this.router.navigate(['/produto-detalhe', id]);
  }
}