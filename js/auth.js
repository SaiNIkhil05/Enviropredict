// Authentication Logic with Firebase

document.addEventListener('DOMContentLoaded', () => {

    // Check Authentication Status on Protected Pages
    // We use onAuthStateChanged for real-time listener
    const protectedPages = ['simulation.html', 'ai-chat.html', 'air-quality.html', 'water-management.html', 'waste-logistics.html'];
    const currentPage = window.location.pathname.split('/').pop();

    // Check Authentication Status
    firebase.auth().onAuthStateChanged((user) => {
        if (user) {
            console.log("Values: User is logged in:", user.email);

            // Update UI
            const userDisplay = document.querySelector('.user-name');
            if (userDisplay) userDisplay.textContent = user.displayName || user.email.split('@')[0];

            const navBtn = document.querySelector('.navbar .btn-primary');
            if (navBtn) {
                navBtn.textContent = 'Logout';
                navBtn.href = "#";
                navBtn.onclick = logout;
            }

            // Redirect from Login/Signup
            if (currentPage === 'login.html' || currentPage === 'signup.html') {
                window.location.href = 'simulation.html';
            }
        } else {
            console.log("Status: User is logged out.");
            if (protectedPages.includes(currentPage)) {
                window.location.href = 'login.html';
            }
        }
    });

    // Login Form Handler
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const msg = document.getElementById('auth-msg');

            msg.textContent = 'Verifying...';
            msg.style.color = 'var(--text-muted)';

            try {
                await firebase.auth().signInWithEmailAndPassword(email, password);
                msg.textContent = 'Success! Redirecting...';
                msg.style.color = 'var(--secondary-color)';
            } catch (error) {
                console.error(error);
                msg.textContent = "Error: " + error.message;
                msg.style.color = '#e74c3c';
            }
        });
    }

    // Signup Form Handler
    const signupForm = document.getElementById('signup-form');
    if (signupForm) {
        signupForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const msg = document.getElementById('auth-msg');

            msg.textContent = 'Creating account...';
            msg.style.color = 'var(--text-muted)';

            try {
                const userCredential = await firebase.auth().createUserWithEmailAndPassword(email, password);
                await userCredential.user.updateProfile({ displayName: name });
                msg.textContent = 'Account created!';
            } catch (error) {
                msg.textContent = error.message;
                msg.style.color = '#e74c3c';
            }
        });
    }
});

function logout() {
    firebase.auth().signOut().then(() => {
        window.location.href = 'index.html';
    }).catch((error) => {
        console.error('Logout Error:', error);
    });
}

function logout() {
    firebase.auth().signOut().then(() => {
        window.location.href = 'index.html';
    }).catch((error) => {
        console.error('Logout Error:', error);
    });
}
