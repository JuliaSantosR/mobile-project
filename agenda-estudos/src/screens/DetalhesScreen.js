import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useTarefas } from '../context/TarefasContext';

const COR_PRIORIDADE = {
  Baixa: { bg: '#D1FAE5', border: '#10B981', texto: '#065F46' },
  Média: { bg: '#FEF3C7', border: '#F59E0B', texto: '#78350F' },
  Alta: { bg: '#FEE2E2', border: '#EF4444', texto: '#7F1D1D' },
};

function LinhaDados({ rotulo, valor, destaque }) {
  return (
    <View style={styles.linhaDados}>
      <Text style={styles.rotulo}>{rotulo}</Text>
      <Text style={[styles.valor, destaque && styles.valorDestaque]}>{valor}</Text>
    </View>
  );
}

export default function DetalhesScreen({ route, navigation }) {
  const { tarefa } = route.params;
  const { excluirTarefa, alternarStatus } = useTarefas();

  const coresPrioridade = COR_PRIORIDADE[tarefa.prioridade] || COR_PRIORIDADE['Baixa'];

  function handleExcluir() {
    Alert.alert(
      'Excluir tarefa',
      `Deseja realmente excluir a tarefa de "${tarefa.disciplina}"?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: () => {
            excluirTarefa(tarefa.id);
            navigation.goBack();
          },
        },
      ]
    );
  }

  function handleAlternarStatus() {
    alternarStatus(tarefa.id);
    navigation.goBack();
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.cabecalho}>
        <Text style={styles.tituloDisciplina}>{tarefa.disciplina}</Text>
        <View
          style={[
            styles.badgePrioridade,
            { backgroundColor: coresPrioridade.bg, borderColor: coresPrioridade.border },
          ]}
        >
          <Text style={[styles.textoBadge, { color: coresPrioridade.texto }]}>
            Prioridade {tarefa.prioridade}
          </Text>
        </View>
        <View
          style={[
            styles.badgeStatus,
            tarefa.concluida ? styles.statusConcluida : styles.statusPendente,
          ]}
        >
          <Text style={styles.textoStatus}>
            {tarefa.concluida ? '✓ Concluída' : '⏳ Pendente'}
          </Text>
        </View>
      </View>

      <View style={styles.secao}>
        <Text style={styles.secaoTitulo}>Informações da Tarefa</Text>
        <LinhaDados rotulo="Disciplina" valor={tarefa.disciplina} />
        <LinhaDados rotulo="Data" valor={tarefa.data} />
        <LinhaDados rotulo="Prioridade" valor={tarefa.prioridade} />
        <LinhaDados
          rotulo="Status"
          valor={tarefa.concluida ? 'Concluída' : 'Pendente'}
        />
      </View>

      <View style={styles.secao}>
        <Text style={styles.secaoTitulo}>Descrição</Text>
        <Text style={styles.descricao}>{tarefa.descricao}</Text>
      </View>

      <View style={styles.acoes}>
        <TouchableOpacity
          style={[
            styles.botao,
            tarefa.concluida ? styles.botaoDesfazer : styles.botaoConcluir,
          ]}
          onPress={handleAlternarStatus}
          activeOpacity={0.85}
        >
          <Text style={styles.textoBotao}>
            {tarefa.concluida ? '↩ Marcar como Pendente' : '✓ Marcar como Concluída'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.botao, styles.botaoExcluir]}
          onPress={handleExcluir}
          activeOpacity={0.85}
        >
          <Text style={[styles.textoBotao, { color: '#EF4444' }]}>🗑️ Excluir Tarefa</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#F0F0FF',
    padding: 20,
  },
  cabecalho: {
    backgroundColor: '#4F46E5',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#4F46E5',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  tituloDisciplina: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 10,
  },
  badgePrioridade: {
    alignSelf: 'flex-start',
    borderWidth: 1.5,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 4,
    marginBottom: 8,
  },
  textoBadge: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  badgeStatus: {
    alignSelf: 'flex-start',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  statusConcluida: {
    backgroundColor: '#D1FAE5',
  },
  statusPendente: {
    backgroundColor: '#FEF3C7',
  },
  textoStatus: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  secao: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 4,
    elevation: 2,
  },
  secaoTitulo: {
    fontSize: 13,
    fontWeight: '700',
    color: '#6B7280',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 12,
  },
  linhaDados: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  rotulo: {
    fontSize: 14,
    color: '#6B7280',
  },
  valor: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
    textAlign: 'right',
    maxWidth: '60%',
  },
  valorDestaque: {
    color: '#4F46E5',
  },
  descricao: {
    fontSize: 15,
    color: '#374151',
    lineHeight: 22,
  },
  acoes: {
    gap: 10,
    marginTop: 4,
  },
  botao: {
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  botaoConcluir: {
    backgroundColor: '#4F46E5',
    shadowColor: '#4F46E5',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  botaoDesfazer: {
    backgroundColor: '#10B981',
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  botaoExcluir: {
    backgroundColor: '#FEF2F2',
    borderWidth: 1.5,
    borderColor: '#FECACA',
  },
  textoBotao: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
});
