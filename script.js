function preencherFormulario(dados) {
    document.querySelector('#endereco').value = dados.logradouro;
    document.querySelector('#bairro').value = dados.bairro;
    document.querySelector('#cidade').value = dados.localidade;
    document.querySelector('#estado').value = dados.uf;
};

async function buscarDados(cep) {
    const cepLimpo = cep.replace(/\D/g, "");
    if (cepLimpo.length !== 8) return;

    const mensagemErro = document.querySelector('#erro');
    mensagemErro.innerHTML = "";
    mensagemErro.classList.remove('erro-efeito');

    try {
        const url = `https://viacep.com.br/ws/${cepLimpo}/json/`;
        const response = await fetch(url);
        const dados = await response.json();

        if (dados.erro) {
            throw new Error ("Esse CEP não existe!");
        } else {
            preencherFormulario(dados);
        }
    } catch (error) {
        mensagemErro.innerHTML = "CEP inválido. Tente novamente!";
        mensagemErro.classList.add('erro-efeito');
        console.log('Erro ao buscar o CEP: ', error);
    }
};

document.querySelector('#cep').addEventListener('focusout', (evento) => {
    buscarDados(evento.target.value);
});