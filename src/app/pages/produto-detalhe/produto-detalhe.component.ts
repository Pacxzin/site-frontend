import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-produto-detalhe',
  templateUrl: './produto-detalhe.component.html',
  styleUrls: ['./produto-detalhe.component.css']
})
export class ProdutoDetalheComponent implements OnInit {
  produto: any;

  produtos = [
    { id: 1, nome: 'Camiseta Angular', preco: 59.9, descricao: 'Camiseta estilosa do Angular', emEstoque: true },
    { id: 2, nome: 'Caneca Dev', preco: 39.9, descricao: 'Caneca para programadores', emEstoque: false },
    { id: 3, nome: 'Adesivo TypeScript', preco: 9.9, descricao: 'Adesivo top pro seu notebook', emEstoque: true }
  ];

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.produto = this.produtos.find(p => p.id === id);
  }
}