$(document).ready(function () {
    // Carregar tarefas salvas localmente
    carregarTarefas();

    // Adicionar tarefa
    $('#addTarefaBtn').on('click', function () {
        var tarefaText = $('#tarefaInput').val();
        if (tarefaText.trim() !== '') {
            addTarefa(tarefaText);
            salvarTarefas();
            $('#tarefaInput').val('');
        }
    });

    // Marcar/desmarcar tarefa como concluída
    $(document).on('click', 'li', function () {
        $(this).toggleClass('completed');
        salvarTarefas();
    });

    // Remover tarefa
    $(document).on('click', 'span', function (e) {
        e.stopPropagation(); // Evitar a propagação do evento para o elemento pai
        $(this).parent().fadeOut(500, function () {
            $(this).remove();
            salvarTarefas();
        });
    });

    // Função para adicionar tarefa
    function addTarefa(text) {
        $('#tarefaList').append('<li><span>&times;</span>' + text + '</li>');
    }

    // Função para carregar tarefas salvas localmente
    function carregarTarefas() {
        // Recupera os dados armazenados na chave 'tarefa' do localStorage
        var tarefa = localStorage.getItem('tarefa');
            console.log("Tarefas")

        // Verifica se existem dados armazenados
        if (tarefa) {
            // Se existirem dados, atualiza o conteúdo do elemento
            // com id 'tarefaList' com esses dados
            $('#tarefaList').html(tarefa);
        }
    }
    // Função para salvar tarefas localmente
    function salvarTarefas() {
        var tarefa = $('#tarefaList').html();
        console.log('Tarefas')
        localStorage.setItem('tarefa', tarefa);
    }
});

