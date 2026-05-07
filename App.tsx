import { View, Text, StyleSheet, Button } from 'react-native';
import { useState } from 'react';

const META_DIARIA = 2000;

export default function App() {
  const [agua, setAgua] = useState(0);
  const [darkMode, setDarkMode] = useState(false);

  const atingiuMeta = agua >= META_DIARIA;
  const botaoColor = darkMode ? '#888' : '#0066CC';
  const corValor = atingiuMeta ? '#1A8917' : darkMode ? '#FFF' : '#111';

  function adicionarAgua() {
    const novo = agua + 250;
    setAgua(novo);
    if (novo >= META_DIARIA && !atingiuMeta) {
      alert('Meta diária atingida!');
    }
  }

  function removerAgua() {
    if (agua >= 250) setAgua(agua - 250);
  }

  function resetarAgua() {
    setAgua(0);
  }

  function verificarMeta() {
    if (atingiuMeta) {
      alert('Meta diária atingida!');
    } else {
      alert(`Faltam ${META_DIARIA - agua} ml para atingir a meta.`);
    }
  }

  return (
    <View style={[styles.container, darkMode ? styles.dark : styles.light]}>
      <Text style={[styles.titulo, darkMode ? styles.darkText : styles.lightText]}>Controle de Água</Text>
      <Text style={[styles.valor, { color: corValor }]}>{agua} ml</Text>
      <Text style={[styles.subtitulo, darkMode ? styles.darkText : styles.lightText]}>
        {atingiuMeta ? 'Meta atingida!' : `Faltam ${META_DIARIA - agua} ml`}
      </Text>

      <View style={styles.botao}>
        <Button title="Beber Água" onPress={adicionarAgua} color={botaoColor} />
      </View>
      <View style={styles.botao}>
        <Button title="Remover Água" onPress={removerAgua} color={botaoColor} />
      </View>
      <View style={styles.botao}>
        <Button title="Verificar Meta" onPress={verificarMeta} color={botaoColor} />
      </View>
      <View style={styles.botao}>
        <Button title="Resetar Contador" onPress={resetarAgua} color={botaoColor} />
      </View>
      <View style={styles.botao}>
        <Button title={darkMode ? 'Modo Claro' : 'Modo Escuro'} onPress={() => setDarkMode(!darkMode)} color={botaoColor} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  valor: {
    fontSize: 42,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitulo: {
    fontSize: 16,
    marginBottom: 20,
  },
  botao: {
    width: '100%',
    maxWidth: 280,
    marginBottom: 8,
  },
  light: {
    backgroundColor: '#FFF',
  },
  dark: {
    backgroundColor: '#121212',
  },
  lightText: {
    color: '#111',
  },
  darkText: {
    color: '#FFF',
  },
});
