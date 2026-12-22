//Comentário unicamente pra teste
const inputTarefa = document.getElementById("inputTarefa");
    const btnAdicionar = document.getElementById("btnAdicionar");
    const listaTarefas = document.getElementById("listaTarefas");
    const contador = document.getElementById("contador");
    const botoesFiltro = document.querySelectorAll(".filtro");

    let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

    let filtroAtual = "todas";


    function salvarTarefas() {
      localStorage.setItem("tarefas", JSON.stringify(tarefas));
    }


    function adicionarTarefa() {

      const texto = inputTarefa.value.trim();

      if (texto === "") {
        alert("Digite uma tarefa.");
        return;
      }

      const novaTarefa = {
        id: Date.now(),
        texto: texto,
        concluida: false
      };

      tarefas.push(novaTarefa);

      salvarTarefas();

      inputTarefa.value = "";

      renderizarTarefas();

      inputTarefa.focus();
    }


    function excluirTarefa(id) {

      tarefas = tarefas.filter(tarefa => tarefa.id !== id);

      salvarTarefas();

      renderizarTarefas();
    }


    function concluirTarefa(id) {

      const tarefa = tarefas.find(tarefa => tarefa.id === id);

      if (tarefa) {
        tarefa.concluida = !tarefa.concluida;
      }

      salvarTarefas();

      renderizarTarefas();
    }


    function editarTarefa(id) {

      const tarefa = tarefas.find(tarefa => tarefa.id === id);

      if (!tarefa) {
        return;
      }

      const novoTexto = prompt(
        "Editar tarefa:",
        tarefa.texto
      );

      if (novoTexto === null) {
        return;
      }

      if (novoTexto.trim() === "") {
        alert("A tarefa não pode ficar vazia.");
        return;
      }

      tarefa.texto = novoTexto.trim();

      salvarTarefas();

      renderizarTarefas();
    }


    function renderizarTarefas() {

      listaTarefas.innerHTML = "";

      let tarefasFiltradas = tarefas;


      if (filtroAtual === "pendentes") {

        tarefasFiltradas = tarefas.filter(
          tarefa => !tarefa.concluida
        );

      }


      if (filtroAtual === "concluidas") {

        tarefasFiltradas = tarefas.filter(
          tarefa => tarefa.concluida
        );

      }


      if (tarefasFiltradas.length === 0) {

        listaTarefas.innerHTML = `
          <li class="vazio">
            Nenhuma tarefa encontrada.
          </li>
        `;

      } else {

        tarefasFiltradas.forEach(tarefa => {

          const li = document.createElement("li");

          li.classList.add("tarefa");


          if (tarefa.concluida) {
            li.classList.add("concluida");
          }


          li.innerHTML = `

            <div class="tarefa-info">

              <input
                type="checkbox"
                ${tarefa.concluida ? "checked" : ""}
              >

              <span></span>

            </div>


            <div class="acoes">

              <button class="editar">
                Editar
              </button>

              <button class="excluir">
                Excluir
              </button>

            </div>

          `;


          li.querySelector("span").textContent = tarefa.texto;


          const checkbox = li.querySelector("input");

          checkbox.addEventListener("change", () => {
            concluirTarefa(tarefa.id);
          });


          const btnEditar = li.querySelector(".editar");

          btnEditar.addEventListener("click", () => {
            editarTarefa(tarefa.id);
          });


          const btnExcluir = li.querySelector(".excluir");

          btnExcluir.addEventListener("click", () => {
            excluirTarefa(tarefa.id);
          });


          listaTarefas.appendChild(li);

        });

      }


      atualizarContador();
    }


    function atualizarContador() {

      const pendentes = tarefas.filter(
        tarefa => !tarefa.concluida
      ).length;

      contador.textContent =
        `${tarefas.length} tarefa(s) no total • ${pendentes} pendente(s)`;

    }


    btnAdicionar.addEventListener("click", adicionarTarefa);


    inputTarefa.addEventListener("keydown", event => {

      if (event.key === "Enter") {
        adicionarTarefa();
      }

    });


    botoesFiltro.forEach(botao => {

      botao.addEventListener("click", () => {

        filtroAtual = botao.dataset.filtro;

        botoesFiltro.forEach(btn => {
          btn.classList.remove("ativo");
        });

        botao.classList.add("ativo");

        renderizarTarefas();

      });

    });


    renderizarTarefas();
