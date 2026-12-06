import { createResourceController } from './resourceControllerFactory.js';

const controller = createResourceController({
  collectionName: 'products',
  responseKey: 'products',
  singularName: 'Product',
});

export const getProducts = controller.getAll;
export const getProductById = controller.getById;
