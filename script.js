let tarefas = [];

function adicionarTarefa() {
  const mensagem = document.getElementById("mensagem");

  const inputTarefa = document.getElementById("inputTarefa"); // aqui criamos uma variavel pra pegar o valor do input, e pra isso usamos o getElementById e colocamos o id do input
  let tarefa = inputTarefa.value.trim(); // aqui criamos uma variavel pra pegar o valor do input que o usuario digitou, e pra isso usamos a propriedade value do input

  if (tarefa == "") {
    let mensagemErro = "Por favor, digite uma tarefa!";
    mensagem.textContent = mensagemErro;
    mensagem.style.color = "#a34743";
  } else {
    let mensagemSucesso = "Tarefa adicionada com sucesso!"; // cria uma variavel de texto pra colocar no p
    mensagem.textContent = mensagemSucesso;
    mensagem.style.color = "#28a745";

    tarefas.push(tarefa);
    renderizarTarefas();
  }
  // aqui adicionamos a nova tarefa na lista de tarefas, e pra isso usamos o appendChild do elemento ul e colocamos a variavel que tem o elemento li que criamos, que é a nova tarefa

  inputTarefa.value = ""; // aqui limpamos o input depois de adicionar a tarefa, e pra isso usamos a propriedade value do input e colocamos uma string vazia pra limpar o campo
}

function renderizarTarefas() {
  const listaTarefas = document.getElementById("listaTarefas"); // aqui criamos uma variavel pra pegar a ul onde as tarefas vão ser adicionadas, e pra isso usamos o getElementById e colocamos o id da ul
  listaTarefas.innerHTML = ""; // aqui limpamos a lista de tarefas antes de renderizar as novas tarefas, e pra isso usamos a propriedade innerHTML do elemento ul e colocamos uma string vazia pra limpar a lista

  for (let i = 0; i < tarefas.length; i++) {
    let novaTarefa = document.createElement("li"); // aqui criamos uma variavel pra criar um novo elemento li, e pra isso usamos o createElement e colocamos o nome do elemento que queremos criar, que no caso é li
    novaTarefa.textContent = tarefas[i]; // aqui colocamos o texto da nova tarefa, e pra isso usamos a propriedade textContent do elemento li e colocamos a variavel que tem o valor do input, que é a tarefa que o usuario digitou

    let botaoExcluir = document.createElement("button"); // aqui criamos uma variavel pra criar um novo elemento button, e pra isso usamos o createElement e colocamos o nome do elemento que queremos criar, que no caso é button
    botaoExcluir.className = "remover"; // aqui colocamos a classe do botão de excluir, e pra isso usamos a propriedade className do elemento button e colocamos o nome da classe que queremos usar, que no caso é excluir
    botaoExcluir.textContent = "Excluir"; // aqui colocamos o texto do botão de excluir, e pra isso usamos a propriedade textContent do elemento button e colocamos o texto que queremos usar, que no caso é excluir
    botaoExcluir.onclick = () => removerTarefa(i);
    novaTarefa.appendChild(botaoExcluir); // aqui adicionamos o botão de excluir na nova tarefa, e pra isso usamos o appendChild do elemento li e colocamos a variavel que tem o elemento button que criamos, que é o botão de excluir

    let botãoeditar = document.createElement("button"); // aqui criamos uma variavel pra criar um novo elemento button, e pra isso usamos o createElement e colocamos o nome do elemento que queremos criar, que no caso é button
    botãoeditar.className = "editar"; // aqui colocamos a classe do botão de editar, e pra isso usamos a propriedade className do elemento button e colocamos o nome da classe que queremos usar, que no caso é editar
    botãoeditar.textContent = "Editar"; // aqui colocamos o texto do botão de editar, e pra isso usamos a propriedade textContent do elemento button e colocamos o texto que queremos usar, que no caso é editar
    botãoeditar.onclick = () => editarTarefa(i); // aqui colocamos a função que vai ser executada quando o usuário clicar no botão de editar, e pra isso usamos a propriedade onclick do elemento button e colocamos uma função anônima que chama a função editarTarefa passando o index da tarefa como argumento 
    novaTarefa.appendChild(botãoeditar); // aqui adicionamos o botão de editar na nova tarefa, e pra isso usamos o appendChild do elemento li e colocamos a variavel que tem o elemento button que criamos, que é o botão de editar




    listaTarefas.appendChild(novaTarefa);
  }
}

function removerTarefa(i) {
  tarefas.splice(i, 1); // aqui removemos a tarefa da lista de tarefas, e pra isso usamos o splice do array de tarefas e colocamos o index da tarefa que queremos remover e o numero 1 pra remover apenas um elemento
  renderizarTarefas();
}

function editarTarefa(i) {
  const novaTarefa = prompt("Digite a nova tarefa:", tarefas[i]); // aqui criamos uma variavel pra pegar o valor da nova tarefa que o usuario vai digitar, e pra isso usamos a função prompt que exibe uma caixa de diálogo para o usuário digitar a nova tarefa, e colocamos como segundo argumento o valor da tarefa atual pra facilitar a edição

  if (novaTarefa !== null && novaTarefa.trim() !== "") { // aqui verificamos se o usuário digitou algo na caixa de diálogo, e pra isso usamos uma condicional que verifica se a variavel novaTarefa é diferente de null (ou seja, se o usuário clicou em OK) e se a variavel novaTarefa depois de tirar os espaços em branco é diferente de uma string vazia (ou seja, se o usuário digitou algo)
    tarefas[i] = novaTarefa.trim(); // aqui atualizamos a tarefa na lista de tarefas com o novo valor que o usuário digitou, e pra isso usamos a indexação do array de tarefas e colocamos a variavel novaTarefa depois de tirar os espaços em branco
    renderizarTarefas();
  } else {  
    alert("A tarefa não pode ser vazia!"); // aqui exibimos um alerta para o usuário caso ele tente editar a tarefa e deixar o campo vazio, e pra isso usamos a função alert que exibe uma caixa de diálogo com a mensagem que queremos mostrar
  } 
}


function limparlista() {
  tarefas.length = 0; // aqui limpamos a lista de tarefas, e pra isso usamos a propriedade length do array de tarefas e colocamos o valor 0 pra limpar o array
  renderizarTarefas();
  const mensagem = document.getElementById("mensagem");
  mensagem.textContent = "Lista de tarefas limpa com sucesso!"; // cria uma variavel de texto pra colocar no p
}