const foods = [
  { name: 'Pizza', emoji: '🍕' },
  { name: 'Sushi', emoji: '🍣' },
  { name: 'Burger', emoji: '🍔' },
  { name: 'Tacos', emoji: '🌮' },
  { name: 'Salad', emoji: '🥗' },
  { name: 'Rotisserie Chicken', emoji: '🍗' },
  { name: 'Ceviche', emoji: '🍤' },
  { name: 'Pasta', emoji: '🍝' },
  { name: 'Ramen', emoji: '🍜' },
  { name: 'Empanadas', emoji: '🥟' },
  { name: 'Burrito', emoji: '🌯' },
  { name: 'Shawarma', emoji: '🥙' },
  { name: 'Steak', emoji: '🥩' },
  { name: 'Paella', emoji: '🥘' },
  { name: 'Tacoria', emoji: '🌮' },
  { name: 'Chipotle', emoji: '🌶️' },
  { name: 'Ercolano', emoji: '🍕' },
  { name: 'Lasagna', emoji: '🍲' },
  { name: 'Coconut', emoji: '🥥' },
  { name: 'Venti', emoji: '☕' },
  { name: 'Factory', emoji: '🏭' },
  { name: 'Mac & Cheese', emoji: '🧀' },
  { name: 'Quesadilla', emoji: '🫓' },
  { name: 'Hot Dog', emoji: '🌭' },
  { name: 'Chicken Curry', emoji: '🍛' }
];

const pickBtn = document.getElementById('pick-btn');
const clearBtn = document.getElementById('clear-btn');
const resultDiv = document.getElementById('result');

let isAnimating = false;

// Enhanced pick function with animation
function pickLunch() {
  if (isAnimating) return;
  
  isAnimating = true;
  pickBtn.disabled = true;
  
  // Remove previous result styling
  resultDiv.classList.remove('has-result');
  
  // Show loading animation
  resultDiv.innerHTML = `
    <div class="loading-animation">
      <span class="loading-emoji">🎲</span>
      <div class="loading-text">Picking your perfect lunch...</div>
    </div>
  `;
  
  // Add loading styles
  const style = document.createElement('style');
  style.textContent = `
    .loading-animation {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 16px;
    }
    
    .loading-emoji {
      font-size: 2.5rem;
      animation: spin 1s linear infinite;
    }
    
    .loading-text {
      font-size: 1.1rem;
      color: var(--text-secondary);
      opacity: 0.8;
    }
    
    @keyframes spin {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
  `;
  document.head.appendChild(style);
  
  // Simulate thinking time for better UX
  setTimeout(() => {
    const randomFood = foods[Math.floor(Math.random() * foods.length)];
    
    // Show result with animation
    resultDiv.innerHTML = `
      <div class="result-content">
        <span class="result-emoji">${randomFood.emoji}</span>
        <div class="result-text">Today's pick: ${randomFood.name}!</div>
        <div class="result-subtitle">Enjoy your delicious meal! 😋</div>
      </div>
    `;
    
    // Add result styles
    const resultStyle = document.createElement('style');
    resultStyle.textContent = `
      .result-content {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 8px;
      }
      
      .result-subtitle {
        font-size: 1rem;
        color: var(--text-secondary);
        opacity: 0.8;
        margin-top: 8px;
      }
    `;
    document.head.appendChild(resultStyle);
    
    resultDiv.classList.add('has-result');
    
    // Re-enable button
    pickBtn.disabled = false;
    isAnimating = false;
    
    // Clean up styles after animation
    setTimeout(() => {
      document.head.removeChild(style);
      document.head.removeChild(resultStyle);
    }, 2000);
  }, 1500);
}

// Enhanced clear function
function clearResult() {
  if (isAnimating) return;
  
  resultDiv.classList.remove('has-result');
  
  // Smooth transition back to placeholder
  setTimeout(() => {
    resultDiv.innerHTML = '<div class="result-placeholder">Click "Pick My Lunch" to get started!</div>';
  }, 150);
}

// Add event listeners
pickBtn.addEventListener('click', pickLunch);
clearBtn.addEventListener('click', clearResult);

// Add keyboard support
document.addEventListener('keydown', (e) => {
  if (e.code === 'Space' || e.code === 'Enter') {
    e.preventDefault();
    if (!isAnimating) {
      pickLunch();
    }
  }
  
  if (e.code === 'Escape') {
    clearResult();
  }
});

// Add subtle page load animation
document.addEventListener('DOMContentLoaded', () => {
  // Add a subtle pulse animation to the pick button
  setInterval(() => {
    if (!isAnimating && !resultDiv.classList.contains('has-result')) {
      pickBtn.style.animation = 'pulse 2s ease-in-out';
      setTimeout(() => {
        pickBtn.style.animation = '';
      }, 2000);
    }
  }, 8000);
});

// Add pulse animation style
const pulseStyle = document.createElement('style');
pulseStyle.textContent = `
  @keyframes pulse {
    0% { transform: scale(1); }
    50% { transform: scale(1.05); }
    100% { transform: scale(1); }
  }
`;
document.head.appendChild(pulseStyle);
