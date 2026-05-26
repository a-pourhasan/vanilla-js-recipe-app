export const renderMeals = (meals, search) => {
  const container = document.getElementById('recipe');
  container.innerHTML = '';

  meals.forEach((meal) => {
    const card = document.createElement('div');
    card.className = 'meal-card';

    card.innerHTML = `
        <img src="${meal.image}" width="150">
        <h3>${meal.name}</h3>
        <p>${meal.category}</p>
        <button class="more-btn">More</button>
      `;

    const btn = card.querySelector('.more-btn');

    btn.addEventListener('click', () => {
      window.location.href = `shared/meal.html?id=${
        meal.id
      }&search=${encodeURIComponent(search)}`;
    });

    container.appendChild(card);
  });
};
