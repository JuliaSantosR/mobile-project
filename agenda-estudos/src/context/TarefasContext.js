import React, { createContext, useContext, useState } from 'react';

const TarefasContext = createContext();

export function TarefasProvider({ children }) {
  const [tarefas, setTarefas] = useState([]);

  function adicionarTarefa(tarefa) {
    const novaTarefa = {
      id: Date.now().toString(),
      disciplina: tarefa.disciplina,
      descricao: tarefa.descricao,
      data: tarefa.data,
      prioridade: tarefa.prioridade,
      concluida: false,
    };
    setTarefas((prev) => [novaTarefa, ...prev]);
  }

  function excluirTarefa(id) {
    setTarefas((prev) => prev.filter((t) => t.id !== id));
  }

  function alternarStatus(id) {
    setTarefas((prev) =>
      prev.map((t) => (t.id === id ? { ...t, concluida: !t.concluida } : t))
    );
  }

  return (
    <TarefasContext.Provider
      value={{ tarefas, adicionarTarefa, excluirTarefa, alternarStatus }}
    >
      {children}
    </TarefasContext.Provider>
  );
}

export function useTarefas() {
  return useContext(TarefasContext);
}
