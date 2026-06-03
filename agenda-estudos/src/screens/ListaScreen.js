import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { useTarefas } from '../context/TarefasContext';

const COR_PRIORIDADE = {
  Baixa: { bg: '#D1FAE5', texto: '#065F46', badge: '#10B981' },
  Média: { bg: '#FEF3C7', texto: '#78350F', badge: '#F59E0B' },
  Alta: { bg: '#FEE2E2', texto: '#7F1D1D', badge: '#EF4444' },
};

function ItemTarefa({ tarefa, onExcluir, onAlternar, onDetalhes }) {
  const coresPrioridade = COR_PRIORIDADE[tarefa.prioridade] || COR_PRIORIDADE['Baixa'];

  return (
    <TouchableOpacity
      style={[styles.card, tarefa.concluida && styles.cardConcluida]}
      onPress={() => onDetalhes(tarefa)}
      activeOpacity={0.85}
    >
      <View style={styles.cardHeader}>
        <View style={styles.disciplinaRow}>
          <Text
            style={[
              styles.disciplina,
              tarefa.concluida && styles.textoConcluido,
            ]}
            numberOfLines={1}
          >
            {tarefa.disciplina}
          </Text>
          <View style={[styles.badge, { backgroundColor: coresPrioridade.badge }]}>
            <Text style={styles.badgeTexto}>{tarefa.prioridade}</Text>
          </View>
        </View>
        <Text style={styles.data}>{tarefa.data}</Text>
      </View>

      <Text
        style={[styles.descricao, tarefa.concluida && styles.textoConcluido]}
        numberOfLines={2}
      >
        {tarefa.descricao}
      </Text>

      <View style={styles.acoes}>
        <TouchableOpacity
          style={[
            styles.botaoStatus,
            tarefa.concluida ? styles.botaoDesfazer : styles.botaoConcluir,
          ]}
          onPress={() => onAlternar(tarefa.id)}
          activeOpacity={0.8}
        >
          <Text style={styles.textoBotaoStatus}>
            {tarefa.concluida ? '↩ Desfazer' : '✓ Concluir'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botaoExcluir}
          onPress={() => onExcluir(tarefa.id, tarefa.disciplina)}
          activeOpacity={0.8}
        >
          <Text style={styles.textoBotaoExcluir}>🗑️ Excluir</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

export default function ListaScreen({ navigation }) {
  const { tarefas, excluirTarefa, alternarStatus } = useTarefas();

  function handleExcluir(id, disciplina) {
    Alert.alert(
      'Excluir tarefa',
      `Deseja realmente excluir a tarefa de "${disciplina}"?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: () => excluirTarefa(id),
        },
      ]
    );
  }

  function handleDetalhes(tarefa) {
    navigation.navigate('Detalhes', { tarefa });
  }

  if (tarefas.length === 0) {
    return (
      <View style={styles.vazio}>
        <Text style={styles.vazioemoji}>📭</Text>
        <Text style={styles.vazioTitulo}>Nenhuma tarefa ainda</Text>
        <Text style={styles.vazioSubtitulo}>
          Vá até a aba Cadastro e adicione sua primeira tarefa!
        </Text>
      </View>
    );
  }

  return (
    <FlatList
      style={styles.lista}
      contentContainerStyle={styles.listaConteudo}
      data={tarefas}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <ItemTarefa
          tarefa={item}
          onExcluir={handleExcluir}
          onAlternar={alternarStatus}
          onDetalhes={handleDetalhes}
        />
      )}
      ListHeaderComponent={
        <Text style={styles.cabecalho}>
          {tarefas.length} {tarefas.length === 1 ? 'tarefa' : 'tarefas'} cadastrada
          {tarefas.length === 1 ? '' : 's'}
        </Text>
      }
    />
  );
}

const styles = StyleSheet.create({
  lista: {
    backgroundColor: '#F0F0FF',
  },
  listaConteudo: {
    padding: 16,
    paddingBottom: 30,
  },
  cabecalho: {
    fontSize: 13,
    color: '#6B7280',
    marginBottom: 12,
    textAlign: 'right',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
    borderLeftWidth: 4,
    borderLeftColor: '#6366F1',
  },
  cardConcluida: {
    borderLeftColor: '#10B981',
    opacity: 0.75,
  },
  cardHeader: {
    marginBottom: 8,
  },
  disciplinaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 2,
  },
  disciplina: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E1B4B',
    flex: 1,
    marginRight: 8,
  },
  textoConcluido: {
    textDecorationLine: 'line-through',
    color: '#9CA3AF',
  },
  badge: {
    borderRadius: 20,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  badgeTexto: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  data: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  descricao: {
    fontSize: 14,
    color: '#4B5563',
    lineHeight: 20,
    marginBottom: 12,
  },
  acoes: {
    flexDirection: 'row',
    gap: 8,
  },
  botaoStatus: {
    flex: 1,
    borderRadius: 8,
    paddingVertical: 8,
    alignItems: 'center',
  },
  botaoConcluir: {
    backgroundColor: '#EEF2FF',
    borderWidth: 1,
    borderColor: '#6366F1',
  },
  botaoDesfazer: {
    backgroundColor: '#F0FDF4',
    borderWidth: 1,
    borderColor: '#10B981',
  },
  textoBotaoStatus: {
    fontSize: 13,
    fontWeight: '600',
    color: '#374151',
  },
  botaoExcluir: {
    backgroundColor: '#FEF2F2',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#FECACA',
  },
  textoBotaoExcluir: {
    fontSize: 13,
    color: '#EF4444',
    fontWeight: '600',
  },
  vazio: {
    flex: 1,
    backgroundColor: '#F0F0FF',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
  vazioemoji: {
    fontSize: 60,
    marginBottom: 16,
  },
  vazioTitulo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1E1B4B',
    marginBottom: 8,
  },
  vazioSubtitulo: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 20,
  },
});
