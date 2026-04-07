import { listaTarefas, atualizarTarefas } from "../script.js";

const botaoEditar = () => {
    const botaoEditar = document.createElement('button');
    botaoEditar.classList.add('edit-button');
    botaoEditar.innerText = 'editar';

    botaoEditar.addEventListener('click', () => editarTarefas(botaoEditar, valor));

    return botaoEditar;
}

const editarTarefas = (botaoEditar, valor) => {
    const novaDescricao = prompt('Digite a nova descrição da tarefa:');

    if (!novaDescricao || novaDescricao.trim() === '') {
        alert('A descrição da tarefa não pode ser vazia.');
        return;
    }

    const tarefaNoArray = listaTarefas.find(t => t.id === valor.id);
    tarefaNoArray.descricao = novaDescricao.trim();
    valor.descricao = novaDescricao.trim();

    const texto = botaoEditar.parentElement.querySelector('.content');
    texto.innerText = novaDescricao.trim();
}

export default botaoEditar;