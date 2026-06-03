import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useTarefas } from '../context/TarefasContext';

export default function HomeScreen() {
  const { tarefas } = useTarefas();

  const total = tarefas.length;
  const concluidas = tarefas.filter((t) => t.concluida).length;
  const pendentes = total - concluidas;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Text style={styles.titulo}>📚 Agenda de Estudos</Text>
        <Text style={styles.subtitulo}>
          Organize suas tarefas e conquiste seus objetivos!
        </Text>
      </View>

      <View style={styles.contadoresContainer}>
        <View style={[styles.card, styles.cardTotal]}>
          <Text style={styles.cardNumero}>{total}</Text>
          <Text style={styles.cardLabel}>Total</Text>
        </View>
        <View style={[styles.card, styles.cardPendente]}>
          <Text style={styles.cardNumero}>{pendentes}</Text>
          <Text style={styles.cardLabel}>Pendentes</Text>
        </View>
        <View style={[styles.card, styles.cardConcluida]}>
          <Text style={styles.cardNumero}>{concluidas}</Text>
          <Text style={styles.cardLabel}>Concluídas</Text>
        </View>
      </View>

      <View style={styles.infoContainer}>
        <Text style={styles.infoTitulo}>Como usar o app</Text>
        <View style={styles.infoItem}>
          <Text style={styles.infoIcone}>✏️</Text>
          <Text style={styles.infoTexto}>
            Acesse a aba <Text style={styles.destaque}>Cadastro</Text> para
            adicionar uma nova tarefa de estudo.
          </Text>
        </View>
        <View style={styles.infoItem}>
          <Text style={styles.infoIcone}>📋</Text>
          <Text style={styles.infoTexto}>
            Veja suas tarefas na aba <Text style={styles.destaque}>Lista</Text>{' '}
            e marque as concluídas.
          </Text>
        </View>
        <View style={styles.infoItem}>
          <Text style={styles.infoIcone}>🔍</Text>
          <Text style={styles.infoTexto}>
            Toque em uma tarefa para ver os{' '}
            <Text style={styles.destaque}>Detalhes</Text> completos.
          </Text>
        </View>
        <View style={styles.infoItem}>
          <Text style={styles.infoIcone}>🗑️</Text>
          <Text style={styles.infoTexto}>
            Deslize ou toque no ícone para{' '}
            <Text style={styles.destaque}>excluir</Text> uma tarefa.
          </Text>
        </View>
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
  header: {
    backgroundColor: '#4F46E5',
    borderRadius: 16,
    padding: 24,
    marginBottom: 20,
    alignItems: 'center',
    shadowColor: '#4F46E5',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitulo: {
    fontSize: 14,
    color: '#C7D2FE',
    textAlign: 'center',
    lineHeight: 20,
  },
  contadoresContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
    gap: 10,
  },
  card: {
    flex: 1,
    borderRadius: 14,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTotal: {
    backgroundColor: '#6366F1',
  },
  cardPendente: {
    backgroundColor: '#F59E0B',
  },
  cardConcluida: {
    backgroundColor: '#10B981',
  },
  cardNumero: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  cardLabel: {
    fontSize: 12,
    color: '#FFFFFF',
    marginTop: 4,
    fontWeight: '600',
  },
  infoContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  infoTitulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E1B4B',
    marginBottom: 16,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
    gap: 10,
  },
  infoIcone: {
    fontSize: 20,
    marginTop: 2,
  },
  infoTexto: {
    flex: 1,
    fontSize: 14,
    color: '#4B5563',
    lineHeight: 20,
  },
  destaque: {
    fontWeight: 'bold',
    color: '#4F46E5',
  },
});
