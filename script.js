[15:42, 31/03/2026] +55 14 99182-7794: import BotaoConclui from "./Componentes/concluirTarefa.js";
import BotaoExcluir from "./Componentes/excluirTarefa.js";
import botaoEditar from "./Componentes/editarTarefa.js";

const lista = document.querySelector('[data-list]');
const input = document.querySelector('[data-form-input]');

export let listaTarefas = JSON.parse(localStorage.getItem('listaTarefas')) || [];

export function atualizarTarefas() {
    localStorage.setItem('listaTarefas', JSON.stringify(listaTarefas));
}

const criarElementoTarefa = (valor) => {
     const tarefa = document.createElement('li');
    tarefa.classList.add('task');

    if (valor.concluida) {
        tarefa.classList.add('concluida');
    }

    const texto = document.createElement('p');
    texto.classList.add('content');
    texto.innerText = valor.descricao;
    
    tarefa.appendChild(texto);
    tarefa.appendChild(BotaoConclui(valor));
    tarefa.appendChild(botaoEditar());
    tarefa.appendChild(BotaoExcluir(valor));
    return tarefa;
}

const criarTarefa = (evento) => {

    evento.preventDefault();

    if (!input.value.trim()){
        alert('O campo não pode estar vazio');
        return;
    }
    
    
    const valor = {
        id:crypto.randomUUID(),
        descricao: input.value.trim(),
        concluida: false
    }

    listaTarefas.push(valor);
    const elementoTarefa = criarElementoTarefa(valor);
    lista.appendChild(elementoTarefa);

    atualizarTarefas();
    input.value = "";
}

listaTarefas.forEach((tarefa) => {
    const elementoTarefa = criarElementoTarefa(tarefa);
    lista.appendChild(elementoTarefa);
});

const NovaTarefa = document.querySelector('[data-form-button]');

NovaTarefa.addEventListener('click', criarTarefa);
