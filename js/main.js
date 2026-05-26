import { searchMeals } from './api.js';
import { renderMeals } from './ui.js';

const input = document.getElementById('searchInput');
const btn = document.getElementById('searchBtn');

const params = new URLSearchParams(window.location.search);
const search = decodeURIComponent(params.get('search') || '');

if (search) {
  input.value = search;

  document.getElementById('recipe').innerHTML = `
    <div id="loader" class="loader-container">
        <div class="loader"></div>
    </div>
    `;
  const meals = await searchMeals(search);
  renderMeals(meals, search);
}

btn.addEventListener('click', async () => {
  if (input.value) {
    const query = input.value.trim();

    document.getElementById('recipe').innerHTML = `
          <div id="loader" class="loader-container">
              <div class="loader"></div>
          </div>
          `;

    const meals = await searchMeals(query);
    renderMeals(meals, query);
  } else alert('write a meal name');
});

input.addEventListener('keypress', async (e) => {
  if (e.key === 'Enter') {
    if (input.value) {
      const query = input.value.trim();

      document.getElementById('recipe').innerHTML = `
          <div id="loader" class="loader-container">
              <div class="loader"></div>
          </div>
          `;

      const meals = await searchMeals(query);
      renderMeals(meals, query);
    } else alert('write a meal name');
  }
});
