import { createResourceController } from './resourceControllerFactory.js';

const controller = createResourceController({
  collectionName: 'posts',
  responseKey: 'posts',
  singularName: 'Post',
});

export const getPosts = controller.getAll;
export const getPostById = controller.getById;
