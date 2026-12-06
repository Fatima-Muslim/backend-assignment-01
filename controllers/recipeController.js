import { createResourceController } from './resourceControllerFactory.js';

const controller = createResourceController({
  collectionName: 'recipes',
  responseKey: 'recipes',
  singularName: 'Recipe',
});

export const getRecipes = controller.getAll;
export const getRecipeById = controller.getById;
