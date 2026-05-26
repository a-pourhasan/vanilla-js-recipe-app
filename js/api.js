import { meals } from './data.js';

export const searchMeals = async (query) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const filtered = meals.filter((meal) =>
        meal.name.toLowerCase().includes(query.toLowerCase())
      );
      resolve(filtered);
    }, 1000);
  });
};
