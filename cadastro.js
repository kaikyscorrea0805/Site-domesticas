function validateForm() {
    var fullname = document.getElementById('fullname').value.trim();
    var email = document.getElementById('email').value.trim();
    var password = document.getElementById('password').value;
    var confirmPassword = document.getElementById('confirm-password').value;

    if (password.length < 6) {
        alert('A senha deve ter no mínimo 6 caracteres.');
        return false;
    }

    if (password !== confirmPassword) {
        alert('As senhas não coincidem.');
        return false;
    }

    alert('Cadastro realizado com sucesso!');
    window.location.href = 'inicial.html';
    return true;
}