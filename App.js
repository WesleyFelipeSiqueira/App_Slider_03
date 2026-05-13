import React, { useState } from 'react';
import { 
  SafeAreaView, 
  View, 
  Text, 
  TextInput, 
  TouchableHighlight, 
  Image, 
  StyleSheet, 
  StatusBar 
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import Slider from '@react-native-community/slider';

export default function App() {
  // 1. Criando os estados do aplicativo
  const [nome, setNome] = useState('');
  const [filme, setFilme] = useState('Matrix');
  const [nota, setNota] = useState(8.0);
  const [comentario, setComentario] = useState('');
  
  // Estado para armazenar o resultado final após clicar no botão
  const [resultado, setResultado] = useState(null);

  // 2. Função disparada pelo botão "Avaliar"
  function confirmarAvaliacao() {
    if (nome === '') {
      alert("Por favor, preencha o seu nome!");
      return;
    }
    
    setResultado({
      nome: nome,
      filme: filme,
      nota: nota.toFixed(1), // Garante que a nota tenha sempre 1 casa decimal (ex: 8.0)
      comentario: comentario
    });
  }

  return (
    <SafeAreaView style={estilos.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#7BC8E2" />

      <Text style={estilos.titulo}>Avaliação de Filmes</Text>

      {/* Caixa de Texto do Nome */}
      <TextInput
        style={estilos.inputVermelho}
        value={nome}
        onChangeText={setNome}
      />

      {/* Picker de Filmes */}
      <Text style={estilos.label}>Escolha o filme:</Text>
      <View style={estilos.pickerContainer}>
        <Picker
          selectedValue={filme}
          onValueChange={(itemValue) => setFilme(itemValue)}
          style={estilos.picker}
        >
          <Picker.Item label="Matrix" value="Matrix" />
          <Picker.Item label="Vingadores" value="Vingadores" />
          <Picker.Item label="Batman" value="Batman" />
        </Picker>
      </View>

      {/* Imagem da Medalha */}
      <Image 
        source={{ uri: 'https://cdn-icons-png.flaticon.com/512/3176/3176294.png' }} 
        style={estilos.imagemMedalha} 
      />

      {/* Slider de Nota */}
      <Text style={estilos.label}>Nota: {nota.toFixed(1)}</Text>
      <Slider
        style={estilos.slider}
        minimumValue={0}
        maximumValue={10}
        step={0.5} // Pula de meio em meio ponto
        value={nota}
        minimumTrackTintColor="#008B8B" // Cor verde escuro/teal (lado esquerdo)
        maximumTrackTintColor="#A9A9A9" // Cor cinza (lado direito)
        thumbTintColor="#008B8B" // Cor da bolinha
        onValueChange={(valor) => setNota(valor)}
      />

      {/* Caixa de Comentários */}
      <TextInput
        style={[estilos.inputVermelho, estilos.inputComentario]}
        value={comentario}
        onChangeText={setComentario}
        multiline={true}
        numberOfLines={3}
      />

      {/* Botão de Avaliar */}
      <TouchableHighlight 
        style={estilos.botao} 
        onPress={confirmarAvaliacao}
        underlayColor="#D84315"
      >
        <Text style={estilos.textoBotao}>Avaliar</Text>
      </TouchableHighlight>

      {/* Resultado (só aparece se o estado 'resultado' não for nulo) */}
      {resultado && (
        <View style={estilos.areaResultado}>
          <Text style={estilos.textoResultado}>Nome: {resultado.nome}</Text>
          <Text style={estilos.textoResultado}>Filme: {resultado.filme}</Text>
          <Text style={estilos.textoResultado}>Nota: {resultado.nota}</Text>
          <Text style={estilos.textoResultado}>Comentário: {resultado.comentario}</Text>
        </View>
      )}

    </SafeAreaView>
  );
}

// 3. Estilos fiéis à imagem do material didático
const estilos = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#7BC8E2', // Fundo azul claro
    padding: 25,
    alignItems: 'center',
  },
  titulo: {
    fontSize: 22,
    marginTop: 20,
    marginBottom: 20,
    color: '#000',
  },
  inputVermelho: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#A52A2A', // Borda vermelha escura
    padding: 10,
    marginBottom: 15,
    fontSize: 16,
  },
  label: {
    width: '100%',
    fontSize: 16,
    marginBottom: 5,
    color: '#000',
  },
  pickerContainer: {
    width: '100%',
    backgroundColor: '#FFF',
    borderWidth: 2,
    borderColor: '#FFA500', // Borda laranja/amarela
    marginBottom: 20,
  },
  picker: {
    width: '100%',
    height: 50,
  },
  imagemMedalha: {
    width: 100,
    height: 100,
    marginBottom: 20,
  },
  slider: {
    width: '100%',
    height: 40,
    marginBottom: 15,
  },
  inputComentario: {
    height: 80,
    textAlignVertical: 'top', // Faz o texto começar do topo
  },
  botao: {
    backgroundColor: '#FF6347', // Laranja
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 5,
    marginBottom: 20,
  },
  textoBotao: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  areaResultado: {
    alignItems: 'center',
    marginTop: 10,
  },
  textoResultado: {
    fontSize: 14,
    color: '#000',
    marginBottom: 2,
  }
});