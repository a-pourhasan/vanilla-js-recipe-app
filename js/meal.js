import { meals } from './data.js';

const params = new URLSearchParams(window.location.search);
const id = Number(params.get('id'));
const search = params.get('search');
const backBtn = document.getElementById('backBtn');

const meal = meals.find((m) => m.id === id);

if (!meal) {
  document.body.innerHTML = '<h2>Meal not found</h2>';
  throw new Error('Meal not found');
}

document.getElementById('title').textContent = meal.name;
document.getElementById('image').src = meal.image;
document.getElementById('category').textContent = meal.category;
document.getElementById('description').textContent = meal.description;

backBtn.addEventListener('click', () => {
  window.location.href = `../index.html?search=${search}`;
});
