document.addEventListener('DOMContentLoaded', () => {
    // Função para redirecionar para a página de resultados de busca
    function search() {
        window.location.href = 'resultados.html';
    }

    // Função para validar o formulário de agendamento
    function validateBookingForm(event) {
        event.preventDefault();
        alert('Serviço agendado com sucesso!');
    }

    // Função para filtrar resultados na página de busca
    function filterResults() {
        // Implementar lógica de filtro aqui
        alert('Resultados filtrados!');
    }


    // inicial botões // 
    // Adicionando eventos aos formulários
    const bookingForm = document.querySelector('.booking-form form');
    if (bookingForm) {
        bookingForm.addEventListener('submit', validateBookingForm);
    }

    const contactForm = document.querySelector('.contact form');
    if (contactForm) {
        contactForm.addEventListener('submit', validateContactForm);
    }

    const loginForm = document.querySelector('.login form');
    if (loginForm) {
        loginForm.addEventListener('submit', login);
    }

    const signupForm = document.querySelector('.signup form');
    if (signupForm) {
        signupForm.addEventListener('submit', signup);
    }

    const searchButton = document.querySelector('.search-bar button');
    if (searchButton) {
        searchButton.addEventListener('click', search);
    }

    const filterButton = document.querySelector('.filters button');
    if (filterButton) {
        filterButton.addEventListener('click', filterResults);
    }
});


// formulario JS
document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('login-form').addEventListener('submit', function(event) {
        event.preventDefault(); // Impede o envio padrão do formulário

        //lógica para lidar com o login, por exemplo:
        let email = document.getElementById('email').value;
        let senha = document.getElementById('senha').value;

        // Exemplo simples de validação (pode ser melhorado com AJAX para login real)
        if (email === 'exemplo@email.com' && senha === 'senha123') {
            alert('Login bem-sucedido!');
            window.location.href = 'inicial.html';
        } else {
            alert('E-mail ou senha incorretos. Por favor, tente novamente.');
        }
    });
});


// Cadastro JS
function validateForm() {
    var fullname = document.getElementById('fullname').value.trim();
    var email = document.getElementById('email').value.trim();
    var password = document.getElementById('password').value;
    var confirmPassword = document.getElementById('confirm-password').value;

    if (password !== confirmPassword) {
        alert('As senhas não coincidem.');
        return false;
    }
    alert('Cadastro realizado com sucesso!');
    window.location.href = 'inicial.html';
    return true;
}


// contato JS
function validateForm() {
    var name = document.getElementById('name').value.trim();
    var email = document.getElementById('email').value.trim();
    var subject = document.getElementById('subject').value.trim();
    var message = document.getElementById('message').value.trim();

    // Verifica se algum campo está vazio
    if (name === '' || email === '' || subject === '' || message === '') {
        alert('Por favor, preencha todos os campos.');
        return false;
    }
    alert('Mensagem enviada com sucesso!');
    window.location.href = 'contato.html';
    return true;
}


// esqueci oh !
document.getElementById('forgot-password-form').addEventListener('submit', function(event) {
    event.preventDefault();
    var email = document.getElementById('email').value.trim();

    if (email === "") {
        alert('Por favor, insira seu e-mail.');
        return false;
    }
    if (email !== "exemplo@email.com") {
        alert('E-mail não cadastrado.');
        return false;
    }
    alert('Um link para recuperação de senha foi enviado para o seu e-mail.');
    window.location.href = 'login.html';
    return true;
});