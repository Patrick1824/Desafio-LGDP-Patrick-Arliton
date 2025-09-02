class Contato {
    constructor(nome, sobrenome, email, cpf, telefone, tipoContato, aceitouTermos, aceitouNewsletter) {
        this.nome = nome;
        this.sobrenome = sobrenome;
        this.email = email;
        this.cpf = cpf;
        this.telefone = telefone;
        this.tipoContato = tipoContato;
        this.aceitouTermos = aceitouTermos;
        this.aceitouNewsletter = aceitouNewsletter;
    }
}

function validarEnvio() {
    const termosCheckbox = document.getElementById("termosCheckbox");
    const enviarBtn = document.getElementById("btn-enviar"); 

    enviarBtn.disabled = !termosCheckbox.checked;
}

function Post(event) {
    event.preventDefault();

    const termosCheckbox = document.getElementById("termosCheckbox");
    const newsletterCheckbox = document.getElementById("newsletterCheckbox");

    if (!termosCheckbox.checked) {
        alert("Por favor, aceite os Termos e Condições para enviar o formulário.");
        return; 
    }

    const form = event.target;

    let data = new Contato(
        form.elements.namedItem("nome").value,
        form.elements.namedItem("sobrenome").value,
        form.elements.namedItem("email").value,
        form.elements.namedItem("cpf").value,
        form.elements.namedItem("telefone").value,
        form.elements.namedItem("contato").value,
        termosCheckbox.checked,
        newsletterCheckbox.checked
    );

    console.log("Dados capturados:", data);
    alert('Obrigado, ' + data.nome + '! Seus dados foram encaminhados com sucesso.');
    
    form.reset();

    validarEnvio();
}
