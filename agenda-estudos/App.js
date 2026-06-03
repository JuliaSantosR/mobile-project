import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import { TarefasProvider } from './src/context/TarefasContext';
import HomeScreen from './src/screens/HomeScreen';
import CadastroScreen from './src/screens/CadastroScreen';
import ListaScreen from './src/screens/ListaScreen';
import DetalhesScreen from './src/screens/DetalhesScreen';

const Tab = createBottomTabNavigator();
const ListaStack = createNativeStackNavigator();

function ListaStackNavigator() {
  return (
    <ListaStack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#4F46E5' },
        headerTintColor: '#FFFFFF',
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      <ListaStack.Screen
        name="ListaMain"
        component={ListaScreen}
        options={{ title: 'Minhas Tarefas' }}
      />
      <ListaStack.Screen
        name="Detalhes"
        component={DetalhesScreen}
        options={{ title: 'Detalhes da Tarefa' }}
      />
    </ListaStack.Navigator>
  );
}

export default function App() {
  return (
    <TarefasProvider>
      <NavigationContainer>
        <StatusBar style="light" backgroundColor="#4F46E5" />
        <Tab.Navigator
          screenOptions={({ route }) => ({
            tabBarIcon: ({ focused, color, size }) => {
              let iconName;
              if (route.name === 'Início') {
                iconName = focused ? 'home' : 'home-outline';
              } else if (route.name === 'Cadastro') {
                iconName = focused ? 'add-circle' : 'add-circle-outline';
              } else if (route.name === 'Lista') {
                iconName = focused ? 'list' : 'list-outline';
              }
              return <Ionicons name={iconName} size={size} color={color} />;
            },
            tabBarActiveTintColor: '#4F46E5',
            tabBarInactiveTintColor: '#9CA3AF',
            tabBarStyle: {
              backgroundColor: '#FFFFFF',
              borderTopColor: '#E5E7EB',
              height: 60,
              paddingBottom: 8,
              paddingTop: 6,
            },
            tabBarLabelStyle: {
              fontSize: 12,
              fontWeight: '600',
            },
            headerStyle: { backgroundColor: '#4F46E5' },
            headerTintColor: '#FFFFFF',
            headerTitleStyle: { fontWeight: 'bold' },
          })}
        >
          <Tab.Screen
            name="Início"
            component={HomeScreen}
            options={{ title: 'Início' }}
          />
          <Tab.Screen
            name="Cadastro"
            component={CadastroScreen}
            options={{ title: 'Nova Tarefa' }}
          />
          <Tab.Screen
            name="Lista"
            component={ListaStackNavigator}
            options={{ headerShown: false, title: 'Lista' }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </TarefasProvider>
  );
}
