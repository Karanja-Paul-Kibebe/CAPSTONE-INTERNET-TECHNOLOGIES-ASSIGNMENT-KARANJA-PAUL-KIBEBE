 
const searchInput = document.getElementById('searchInput');
const productGrid = document.getElementById('productGrid');

if(searchInput && productGrid) {
    searchInput.addEventListener('input', () => {
        const filter = searchInput.value.toLowerCase();
        const cards = productGrid.getElementsByClassName('product-card');
        Array.from(cards).forEach(card => {
            const title = card.querySelector('h3').textContent.toLowerCase();
            if(title.includes(filter)) {
                card.style.display = '';
            } else {
                card.style.display = 'none';
            }
        });
    });
} 
// Simple search



const signupForm = document.getElementById('signupForm');
if(signupForm) {
    signupForm.addEventListener('submit', e => {
        e.preventDefault();
        const name = document.getElementById('name').value;
        document.cookie = `username=${name}; max-age=86400; path=/`;
        alert(`Welcome ${name}! Your account has been created.`);
        //window.location.href = 'signin.html';
    });
}

/* ========== SIGNIN GREETING ========== */
function getCookie(name) {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if(parts.length === 2) return parts.pop().split(';').shift();
}

const username = getCookie('username');
const greeting = document.getElementById('greeting');
if(username && greeting) {
    greeting.textContent = `Welcome back ${username}`;
}
