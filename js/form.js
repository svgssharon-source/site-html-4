const form = document.getElementById('cadastroForm');
const feedback = document.getElementById('feedback');

form.addEventListener('submit', function(e) {
    e.preventDefault(); // evita envio real

    let nome = document.getElementById('nome').value.trim();
    let email = document.getElementById('email').value.trim();
    let cpf = document.getElementById('cpf').value.trim();
    let telefone = document.getElementById('telefone').value.trim();
    let dataNascimento = document.getElementById('dataNascimento').value;
    let endereco = document.getElementById('endereco').value.trim();
    let cep = document.getElementById('cep').value.trim();
    let cidade = document.getElementById('cidade').value.trim();
    let estado = document.getElementById('estado').value;

    // Validação simples
    if(!nome || !email || !cpf || !telefone || !dataNascimento || !endereco || !cep || !cidade || !estado){
        feedback.textContent = 'Por favor, preencha todos os campos corretamente!';
        feedback.style.color = 'red';
        return;
    }

    // Se passou na validação
    feedback.textContent = 'Cadastro enviado com sucesso!';
    feedback.style.color = 'green';

    // Limpa o formulário
    form.reset();
});
