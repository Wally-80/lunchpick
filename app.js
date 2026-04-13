const foods = [
  { name: 'Pizza', emoji: '🍕' },
  { name: 'Sushi', emoji: '🍣' },
  { name: 'Burger', emoji: '🍔' },
  { name: 'Tacos', emoji: '🌮' },
  { name: 'Salad', emoji: '🥗' },
  { name: 'Chicken', emoji: '🍗' },
  { name: 'Pasta', emoji: '🍝' },
  { name: 'Ramen', emoji: '🍜' },
  { name: 'Burrito', emoji: '🌯' },
  { name: 'Shawarma', emoji: '🥙' },
  { name: 'Steak', emoji: '🥩' },
  { name: 'Sandwich', emoji: '🥪' },
  { name: 'Dim Sum', emoji: '🥟' },
  { name: 'Phở', emoji: '🍜' },
  { name: 'Poke Bowl', emoji: '🍛' },
  { name: 'Curry', emoji: '🍛' },
  { name: 'Fish & Chips', emoji: '🐟' },
  { name: 'Falafel', emoji: '🫓' },
  { name: 'Donut', emoji: '🍩' },
  { name: 'Smoothie', emoji: '🥤' }
];

const pickBtn = document.getElementById('pick-btn');
const clearBtn = document.getElementById('clear-btn');
const resultDiv = document.getElementById('result');

let isAnimating = false;

/**
 * Picks a random food item with an animation sequence
 */
function pickLunch() {
  if (isAnimating) return;
  
  isAnimating = true;
  pickBtn.disabled = true;
  
  // Reset state
  resultDiv.classList.remove('has-result');
  
  // Show loading state
  resultDiv.innerHTML = `
    <div class="loading-animation">
      <span class="loading-emoji">🎲</span>
      <div class="loading-text">Selecting your next meal...</div>
    </div>
  `;
  
  // Simulate selection process
  setTimeout(() => {
    const randomFood = foods[Math.floor(Math.random() * foods.length)];
    
    // Display result
    resultDiv.innerHTML = `
      <div class="result-content">
        <span class="result-emoji">${randomFood.emoji}</span>
        <div class="result-text">Today's Pick: ${randomFood.name}</div>
        <div class="result-subtitle">Enjoy your delicious meal! 😋</div>
      </div>
    `;
    
    resultDiv.classList.add('has-result');
    
    // Re-enable interactions
    pickBtn.disabled = false;
    isAnimating = false;
  }, 1200);
}

/**
 * Resets the result display to initial state
 */
function clearResult() {
  if (isAnimating) return;
  
  resultDiv.classList.remove('has-result');
  
  setTimeout(() => {
    resultDiv.innerHTML = '<div class="result-placeholder">Click the button to find your lunch!</div>';
  }, 150);
}

// Event Listeners
pickBtn.addEventListener('click', pickLunch);
clearBtn.addEventListener('click', clearResult);

// Keyboard Accessibility
document.addEventListener('keydown', (e) => {
  if ((e.code === 'Space' || e.code === 'Enter') && !isAnimating) {
    if (document.activeElement !== clearBtn) {
      e.preventDefault();
      pickLunch();
    }
  }
  
  if (e.code === 'Escape') {
    clearResult();
  }
});

// Periodic interactions
document.addEventListener('DOMContentLoaded', () => {
  // Subtle pulse animation to guide user
  setInterval(() => {
    if (!isAnimating && !resultDiv.classList.contains('has-result')) {
      pickBtn.classList.add('pulse-animation');
      setTimeout(() => {
        pickBtn.classList.remove('pulse-animation');
      }, 2000);
    }
  }, 8000);
});
