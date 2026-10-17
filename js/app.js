import { initAuth } from './auth.js';
import { renderCategories } from './categories.js';
import { initSuggestions } from './suggestions.js';
import { initSearch } from './products.js';
import { initComments } from './comments.js';
import { setupEvents } from './events.js';
import { initCart } from './cart.js';

document.addEventListener('DOMContentLoaded', () => {
    initAuth();
    renderCategories();
    initSuggestions();
    initSearch();
    initComments();
    initCart();
    setupEvents();
});
