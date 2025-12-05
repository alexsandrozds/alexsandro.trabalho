
const form = document.getElementById('formContato');
const mensagemSucesso = document.getElementById('mensagem-sucesso');
form.addEventListener('submit', function(event) {
// Impede o envio padrão do formulário (que recarregaria a página)
    event.preventDefault();
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const mensagem = document.getElementById('mensagem').value.trim();

//Validação de campos vazios 
    if (nome === '' || email === '' || mensagem === '') {
        alert('Por favor, preencha todos os campos do formulário.');
        return; 
    }

//Validação de formato de e-mail 
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; 
    if (!emailRegex.test(email)) {
        alert('Por favor, insira um endereço de e-mail válido (ex: usuario@dominio.com).');
        return;
    }
//Simulação do envio (após validação bem-sucedida) 
    form.reset();
    mensagemSucesso.style.display = 'block';
    setTimeout(() => {
        mensagemSucesso.style.display = 'none';
    }, 5000);
});