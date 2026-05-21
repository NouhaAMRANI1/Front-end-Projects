let searchResults = [];
let currentTab    = 'results';

let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
let wishlist  = JSON.parse(localStorage.getItem('wishlist'))  || [];

const searchInput = document.getElementById('search-input');
const searchBtn   = document.getElementById('search-btn');
const booksGrid   = document.getElementById('books-grid');
const statusMsg   = document.getElementById('status-msg');
const tabs        = document.querySelectorAll('.tab');

searchBtn.addEventListener('click', searchBooks);

searchInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') searchBooks();
});

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    currentTab = tab.dataset.tab;
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    renderCurrentTab();
  });
});

async function searchBooks() {
  const query = searchInput.value.trim();
  if (!query) return;

  // Switch to results tab
  currentTab = 'results';
  tabs.forEach(t => t.classList.remove('active'));
  document.querySelector('[data-tab="results"]').classList.add('active');

  statusMsg.textContent = '';
  booksGrid.innerHTML = '<div class="spinner">⏳</div>';

  try {
    const res = await fetch(
      `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&limit=20&fields=key,title,author_name,first_publish_year,cover_i`
    );
    const data = await res.json();

    if (data.docs.length === 0) {
      booksGrid.innerHTML = '';
      statusMsg.textContent = `No books found for "${query}". Try a different search!`;
      return;
    }

    searchResults = data.docs;
    statusMsg.textContent = '';
    renderBooks(searchResults);

  } catch (error) {
    booksGrid.innerHTML = '';
    statusMsg.textContent = 'Something went wrong. Check your connection and try again.';
  }
}

function renderCurrentTab() {
  statusMsg.textContent = '';

  if (currentTab === 'results') {
    if (searchResults.length === 0) {
      booksGrid.innerHTML = '';
      statusMsg.textContent = 'Search for a book to get started!';
    } else {
      renderBooks(searchResults);
    }
  }

  if (currentTab === 'favorites') {
    if (favorites.length === 0) {
      booksGrid.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">⭐</div>
          <p>No favorites yet! Star a book to save it here.</p>
        </div>`;
    } else {
      renderBooks(favorites);
    }
  }

  if (currentTab === 'wishlist') {
    if (wishlist.length === 0) {
      booksGrid.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">🔖</div>
          <p>Your wishlist is empty! Bookmark a book to save it here.</p>
        </div>`;
    } else {
      renderBooks(wishlist);
    }
  }
}

function renderBooks(books) {
  booksGrid.innerHTML = '';

  books.forEach(book => {
    const isFav  = favorites.some(b => b.key === book.key);
    const isWish = wishlist.some(b => b.key === book.key);

    const coverUrl = book.cover_i
      ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
      : null;

    const card = document.createElement('div');
    card.classList.add('book-card');

    card.innerHTML = `
      <div class="book-cover">
        ${coverUrl
          ? `<img src="${coverUrl}" alt="${book.title}" />`
          : '📖'
        }
      </div>
      <div class="book-info">
        <div class="book-title">${book.title}</div>
        <div class="book-author">${book.author_name?.[0] || 'Unknown Author'}</div>
        <div class="book-year">${book.first_publish_year || 'Unknown Year'}</div>
        <div class="book-actions">
          <button
            class="action-btn ${isFav ? 'active-fav' : ''}"
            data-key="${book.key}"
            data-action="favorite"
            title="Add to Favorites"
          >${isFav ? '⭐ Saved' : '⭐ Fav'}</button>
          <button
            class="action-btn ${isWish ? 'active-wish' : ''}"
            data-key="${book.key}"
            data-action="wishlist"
            title="Add to Wishlist"
          >${isWish ? '🔖 Saved' : '🔖 List'}</button>
        </div>
      </div>
    `;

    card.querySelector('[data-action="favorite"]')
      .addEventListener('click', () => toggleSaved(book, 'favorites'));

    card.querySelector('[data-action="wishlist"]')
      .addEventListener('click', () => toggleSaved(book, 'wishlist'));

    booksGrid.appendChild(card);
  });
}

function toggleSaved(book, listName) {
  let list = listName === 'favorites' ? favorites : wishlist;

  const exists = list.some(b => b.key === book.key);

  if (exists) {

    if (listName === 'favorites') {
      favorites = favorites.filter(b => b.key !== book.key);
    } else {
      wishlist = wishlist.filter(b => b.key !== book.key);
    }
  } else {

    list.push(book);
  }

  localStorage.setItem('favorites', JSON.stringify(favorites));
  localStorage.setItem('wishlist',  JSON.stringify(wishlist));

  renderCurrentTab();
}
