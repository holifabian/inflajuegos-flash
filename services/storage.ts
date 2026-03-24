
import { Product } from '../types';
import { INITIAL_PRODUCTS } from '../constants';

export const StorageService = {
  getProducts: (): Product[] => {
    return INITIAL_PRODUCTS;
  }
};
