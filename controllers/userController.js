import { createResourceController } from './resourceControllerFactory.js';

const controller = createResourceController({
  collectionName: 'users',
  responseKey: 'users',
  singularName: 'User',
});

export const getUsers = controller.getAll;
export const getUserById = controller.getById;
