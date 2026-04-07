import { listaTarefas, atualizarTarefas } from "../script.js";

const BotaoExcluir = (valor) => {
    const botaoExcluir = document.createElement('button');
    botaoExcluir.classList.add('delete-button');
    botaoExcluir.innerText = 'Excluir';

    botaoExcluir.addEventListener('click', () => deletarTarefa(botaoExcluir, valor));


    return botaoExcluir;
}

const deletarTarefa = (botaoExcluir, valor) => {
    const tarefaCompleta = botaoExcluir.parentElement;
    const indice = listaTarefas.findIndex(t => t.id === valor.id);
    listaTarefas.splice(indice, 1);
    tarefaCompleta.remove();
    atualizarTarefas();
}

export default BotaoExcluir;