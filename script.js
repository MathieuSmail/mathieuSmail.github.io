// ================================
// MODAL LOGIC (RULES)
// ================================
const rulesButton = document.querySelector('.rules-button');
const rulesModal  = document.getElementById('rules-modal');
const closeButton = document.querySelector('#rules-modal .modal-close');

if (rulesButton && rulesModal && closeButton) {
  rulesButton.addEventListener('click', () => {
    rulesModal.classList.remove('hidden');
  });

  closeButton.addEventListener('click', () => {
    rulesModal.classList.add('hidden');
  });

  rulesModal.addEventListener('click', (event) => {
    if (event.target === rulesModal) {
      rulesModal.classList.add('hidden');
    }
  });
}


// ================================
// PRE-LOBBY SWITCH
// ================================
const preLobbySection = document.getElementById('pre-lobby');
const lobbySection    = document.getElementById('lobby');
const createLobbyBtn  = document.querySelector('.prelobby-create');
const rulesPanel = document.getElementById('rules-panel');

if (preLobbySection && lobbySection && createLobbyBtn) {
  createLobbyBtn.addEventListener('click', () => {
    preLobbySection.classList.add('hidden');
    if (rulesPanel) rulesPanel.classList.add('hidden');
    lobbySection.classList.remove('hidden');
  });
}

// ================================
// BACK TO MENU BUTTON
// ================================
const backButton = document.querySelector('.back-button');

if (backButton && preLobbySection && lobbySection && rulesPanel) {
  backButton.addEventListener('click', () => {
    // hide lobby
    lobbySection.classList.add('hidden');

    // show pre-lobby & rules panel
    preLobbySection.classList.remove('hidden');
    rulesPanel.classList.remove('hidden');
  });
}



// ================================
// PLAYER LIST LOGIC
// ================================

// UI elements
const playersListEl = document.querySelector('.players-list');
const addPlayerBtn  = document.querySelector('.lobby-add-player');

// stored data
const players = [];

// index being edited (null means adding new)
let editIndex = null;

// render list
function renderPlayers() {
  if (!playersListEl) return;

  playersListEl.innerHTML = '';

  players.forEach((player, index) => {
    const li = document.createElement('li');
    li.className = 'player-row';

    // left side (dot + name)
    const main = document.createElement('div');
    main.className = 'player-main';

    const dot = document.createElement('span');
    dot.className = 'dot';

    const nameSpan = document.createElement('span');
    nameSpan.className = 'player-name';
    nameSpan.textContent = player.name;

    const categorySpan = document.createElement('span');
    categorySpan.className = 'player-category';
    categorySpan.textContent = player.category;

    main.appendChild(dot);
    main.appendChild(nameSpan);

    // right side actions
    const actions = document.createElement('div');
    actions.className = 'player-actions';

    // EDIT icon (pencil)
    const editBtn = document.createElement('div');
    editBtn.className = 'player-icon';
    editBtn.innerHTML = `
      <svg viewBox="0 0 24 24">
        <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 
        7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34a1 1 0 0 
        0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>
      </svg>
    `;

    editBtn.addEventListener('click', () => {
      // load data into modal inputs
      nameInput.value = player.name;
      categoryInput.value = player.category;

      // store current index
      editIndex = index;

      // open modal
      addPlayerModal.classList.remove('hidden');
    });

    // DELETE icon (trash)
    const deleteBtn = document.createElement('div');
    deleteBtn.className = 'player-icon';
    deleteBtn.innerHTML = `
      <svg viewBox="0 0 24 24">
        <path d="M16 9v10H8V9h8m-1.5-6h-5l-1 1H5v2h14V4h-3.5l-1-1z"/>
      </svg>
    `;

    deleteBtn.addEventListener('click', () => {
      players.splice(index, 1);
      renderPlayers();
    });

    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    // assemble row
    li.appendChild(main);
    li.appendChild(categorySpan);
    li.appendChild(actions);

    playersListEl.appendChild(li);
  });
}

// initial render
renderPlayers();

// ================================
// ADD-PLAYER MODAL LOGIC
// ================================
const addPlayerModal = document.getElementById('add-player-modal');
const nameInput      = document.getElementById('player-name-input');
const categoryInput  = document.getElementById('player-category-input');
const confirmAddBtn  = document.querySelector('.modal-confirm');

if (addPlayerBtn && addPlayerModal) {
  addPlayerBtn.addEventListener('click', () => {
    nameInput.value = "";
    categoryInput.value = "";
    editIndex = null; // new player
    addPlayerModal.classList.remove('hidden');
  });
}

if (confirmAddBtn) {
  confirmAddBtn.addEventListener('click', () => {
    const name = nameInput.value.trim();
    const category = categoryInput.value.trim();

    if (!name || !category) return;

    if (editIndex !== null) {
      // editing existing player
      players[editIndex] = { name, category };
      editIndex = null;
    } else {
      // adding new player
      players.push({ name, category });
    }

    renderPlayers();
    addPlayerModal.classList.add('hidden');
  });
}

// clicking outside closes add-player modal
if (addPlayerModal) {
  addPlayerModal.addEventListener('click', (e) => {
    if (e.target === addPlayerModal) {
      addPlayerModal.classList.add('hidden');
    }
  });
}
