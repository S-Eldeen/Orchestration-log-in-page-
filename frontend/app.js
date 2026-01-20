const form = document.getElementById('loginForm');
const msg = document.getElementById('msg');

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    msg.textContent = 'Connecting...';

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    try {
        console.log('Sending to:', 'http://backend.login-app.svc.cluster.local:3000/api/login');
        const res = await fetch('/api/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password })
});


        const data = await res.json();
        console.log('Response:', data);

        if (res.ok && data.success) {
            msg.style.color = 'green';
            msg.textContent = '✅ ' + data.message || 'Login success!';
        } else {
            msg.style.color = 'red';
            msg.textContent = '❌ ' + (data.message || 'Login failed');
        }
    } catch (err) {
        console.error('Fetch error:', err);
        msg.style.color = 'red';
        msg.textContent = `❌ ${err.message}`;
    }
});


