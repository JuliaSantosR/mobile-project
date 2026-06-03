import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useTarefas } from '../context/TarefasContext';

const PRIORIDADES = ['Baixa', 'Média', 'Alta'];

const COR_PRIORIDADE = {
  Baixa: { bg: '#D1FAE5', border: '#10B981', texto: '#065F46' },
  Média: { bg: '#FEF3C7', border: '#F59E0B', texto: '#78350F' },
  Alta: { bg: '#FEE2E2', border: '#EF4444', texto: '#7F1D1D' },
};

function aplicarMascaraData(texto) {
  const apenasNumeros = texto.replace(/\D/g, '');
  if (apenasNumeros.length <= 2) return apenasNumeros;
  if (apenasNumeros.length <= 4)
    return `${apenasNumeros.slice(0, 2)}/${apenasNumeros.slice(2)}`;
  return `${apenasNumeros.slice(0, 2)}/${apenasNumeros.slice(2, 4)}/${apenasNumeros.slice(4, 8)}`;
}

function validarData(data) {
  const regex = /^\d{2}\/\d{2}\/\d{4}$/;
  if (!regex.test(data)) return false;
  const [dia, mes, ano] = data.split('/').map(Number);
  if (mes < 1 || mes > 12) return false;
  if (dia < 1 || dia > 31) return false;
  if (ano < 1900 || ano > 2100) return false;
  return true;
}

export default function CadastroScreen() {
  const { adicionarTarefa } = useTarefas();

  const [disciplina, setDisciplina] = useState('');
  const [descricao, setDescricao] = useState('');
  const [data, setData] = useState('');
  const [prioridade, setPrioridade] = useState('Média');
  const [erros, setErros] = useState({});

  function handleData(texto) {
    setData(aplicarMascaraData(texto));
  }

  function validarFormulario() {
    const novosErros = {};

    if (!disciplina.trim()) {
      novosErros.disciplina = 'Informe o nome da disciplina.';
    }

    if (!descricao.trim()) {
      novosErros.descricao = 'Informe a descrição da tarefa.';
    } else if (descricao.trim().length < 10) {
      novosErros.descricao = 'A descrição deve ter pelo menos 10 caracteres.';
    }

    if (!data.trim()) {
      novosErros.data = 'Informe a data no formato dd/mm/aaaa.';
    } else if (!validarData(data)) {
      novosErros.data = 'Data inválida. Use o formato dd/mm/aaaa.';
    }

    setErros(novosErros);
    return Object.keys(novosErros).length === 0;
  }

  function handleSalvar() {
    if (!validarFormulario()) return;

    adicionarTarefa({ disciplina: disciplina.trim(), descricao: descricao.trim(), data, prioridade });

    setDisciplina('');
    setDescricao('');
    setData('');
    setPrioridade('Média');
    setErros({});

    Alert.alert('Sucesso!', 'Tarefa cadastrada com sucesso.', [{ text: 'OK' }]);
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.tituloPagina}>Nova Tarefa</Text>

        <View style={styles.campo}>
          <Text style={styles.label}>Disciplina *</Text>
          <TextInput
            style={[styles.input, erros.disciplina && styles.inputErro]}
            placeholder="Ex: Matemática, Português..."
            placeholderTextColor="#9CA3AF"
            value={disciplina}
            onChangeText={(t) => {
              setDisciplina(t);
              setErros((e) => ({ ...e, disciplina: undefined }));
            }}
            maxLength={60}
          />
          {erros.disciplina ? (
            <Text style={styles.textoErro}>{erros.disciplina}</Text>
          ) : null}
        </View>

        <View style={styles.campo}>
          <Text style={styles.label}>
            Descrição da tarefa *{' '}
            <Text style={styles.contadorChar}>({descricao.length}/10 mín.)</Text>
          </Text>
          <TextInput
            style={[styles.input, styles.inputMultilinha, erros.descricao && styles.inputErro]}
            placeholder="Descreva o que precisa ser estudado ou feito..."
            placeholderTextColor="#9CA3AF"
            value={descricao}
            onChangeText={(t) => {
              setDescricao(t);
              setErros((e) => ({ ...e, descricao: undefined }));
            }}
            multiline
            numberOfLines={3}
            maxLength={300}
          />
          {erros.descricao ? (
            <Text style={styles.textoErro}>{erros.descricao}</Text>
          ) : null}
        </View>

        <View style={styles.campo}>
          <Text style={styles.label}>Data *</Text>
          <TextInput
            style={[styles.input, erros.data && styles.inputErro]}
            placeholder="dd/mm/aaaa"
            placeholderTextColor="#9CA3AF"
            value={data}
            onChangeText={(t) => {
              handleData(t);
              setErros((e) => ({ ...e, data: undefined }));
            }}
            keyboardType="numeric"
            maxLength={10}
          />
          {erros.data ? (
            <Text style={styles.textoErro}>{erros.data}</Text>
          ) : null}
        </View>

        <View style={styles.campo}>
          <Text style={styles.label}>Prioridade</Text>
          <View style={styles.prioridadeContainer}>
            {PRIORIDADES.map((p) => {
              const selecionada = prioridade === p;
              const cores = COR_PRIORIDADE[p];
              return (
                <TouchableOpacity
                  key={p}
                  style={[
                    styles.botaoPrioridade,
                    { borderColor: cores.border },
                    selecionada && { backgroundColor: cores.bg },
                  ]}
                  onPress={() => setPrioridade(p)}
                  activeOpacity={0.7}
                >
                  <Text
                    style={[
                      styles.textoPrioridade,
                      selecionada
                        ? { color: cores.texto, fontWeight: 'bold' }
                        : { color: '#6B7280' },
                    ]}
                  >
                    {p}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        <TouchableOpacity style={styles.botaoSalvar} onPress={handleSalvar} activeOpacity={0.85}>
          <Text style={styles.textoBotaoSalvar}>Salvar Tarefa</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#F0F0FF',
    padding: 20,
  },
  tituloPagina: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1E1B4B',
    marginBottom: 20,
  },
  campo: {
    marginBottom: 18,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 6,
  },
  contadorChar: {
    fontSize: 12,
    fontWeight: '400',
    color: '#9CA3AF',
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#D1D5DB',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: '#111827',
  },
  inputMultilinha: {
    height: 90,
    textAlignVertical: 'top',
  },
  inputErro: {
    borderColor: '#EF4444',
  },
  textoErro: {
    color: '#EF4444',
    fontSize: 12,
    marginTop: 4,
    marginLeft: 2,
  },
  prioridadeContainer: {
    flexDirection: 'row',
    gap: 10,
  },
  botaoPrioridade: {
    flex: 1,
    borderWidth: 2,
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  textoPrioridade: {
    fontSize: 14,
  },
  botaoSalvar: {
    backgroundColor: '#4F46E5',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 10,
    shadowColor: '#4F46E5',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 5,
  },
  textoBotaoSalvar: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
});
