document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('loginForm') as HTMLFormElement | null;
  if (!loginForm) return;

  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = (document.getElementById('loginEmail') as HTMLInputElement)?.value;
    const password = (document.getElementById('loginPassword') as HTMLInputElement)?.value;

    fetch('http://localhost:3000/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          window.location.href = 'menu.html'; // Redirige al menú si el usuario existe
        } else {
          alert(data.error || 'Usuario o contraseña incorrectos');
        }
      })
      .catch(() => {
        alert('Error de conexión con el servidor');
      });
  });
});