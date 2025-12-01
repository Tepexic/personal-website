// Retro microinteractions: visit counter, guestbook, and simple effects

// Visit counter using localStorage
const KEY_COUNT = 'pv_count_v1';
let count = parseInt(localStorage.getItem(KEY_COUNT) || '0', 10);
count = isNaN(count) ? 1 : count + 1;
localStorage.setItem(KEY_COUNT, String(count));
document.getElementById('hitcount').textContent = count.toString().padStart(6, '0');

// Guestbook functionality
const KEY_GUESTBOOK = 'guestbook_entries_v1';
let entries = JSON.parse(localStorage.getItem(KEY_GUESTBOOK) || '[]');

function renderEntries() {
  const container = document.getElementById('guestbook-entries');
  container.innerHTML = entries.map(entry => `
    <div>
      <strong>${entry.name}</strong> (${new Date(entry.timestamp).toLocaleDateString()}):
      <p>${entry.message}</p>
    </div>
  `).join('');
}

renderEntries();

document.getElementById('guestbook-form').addEventListener('submit', function(e) {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const message = document.getElementById('message').value.trim();
  if (name && message) {
    entries.push({
      name,
      message,
      timestamp: Date.now()
    });
    localStorage.setItem(KEY_GUESTBOOK, JSON.stringify(entries));
    renderEntries();
    this.reset();
    showToast('Entry added!');
  }
});

document.getElementById('clear-guestbook').addEventListener('click', function() {
  if (confirm('Clear all guestbook entries?')) {
    entries = [];
    localStorage.setItem(KEY_GUESTBOOK, JSON.stringify(entries));
    renderEntries();
    showToast('Guestbook cleared!');
  }
});

// Simple toast notification
function showToast(message) {
  const toast = document.createElement('div');
  toast.textContent = message;
  toast.style.position = 'fixed';
  toast.style.top = '20px';
  toast.style.right = '20px';
  toast.style.background = '#ff66cc';
  toast.style.color = '#000';
  toast.style.padding = '0.5rem 1rem';
  toast.style.border = '2px outset #ccc';
  toast.style.zIndex = '1000';
  document.body.appendChild(toast);
  setTimeout(() => document.body.removeChild(toast), 3000);
}

// Microinteractions: hover effects on panels
document.querySelectorAll('.panel').forEach(panel => {
  panel.addEventListener('mouseenter', () => {
    panel.style.transform = 'scale(1.02)';
    panel.style.transition = 'transform 0.2s';
  });
  panel.addEventListener('mouseleave', () => {
    panel.style.transform = 'scale(1)';
  });
});

// Retro sound effect on button clicks (optional, muted by default)
function playClickSound() {
  // Placeholder for retro beep sound, e.g., using Web Audio API
  // For now, just a console log
  console.log('Beep!');
}

document.querySelectorAll('button').forEach(btn => {
  btn.addEventListener('click', playClickSound);
});