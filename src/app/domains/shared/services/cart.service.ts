import { computed, Injectable, signal } from '@angular/core';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  cart = signal<Product[]>([]);
  total = computed(() => {
    const cart = this.cart();
    return cart.reduce((total, product) => total + product.price, 0);
  })

  constructor() { }

  addToCart(product: Product) {
    this.cart.update(prevCart => [...prevCart, product]);
  }

  removeFromCart(product: Product) {
    this.cart.update(prevCart => prevCart.filter(item => item.id !== product.id));
  }
}
