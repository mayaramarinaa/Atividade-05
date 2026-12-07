import { useEffect, useState } from 'react';
import { ScrollView, Image } from 'react-native';
import { Text, Button } from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Detalhes({ route }) {
  const { produto } = route.params;
  const [favorito, setFavorito] = useState(false);

  // ao abrir, vê se esse produto já foi favoritado
  useEffect(() => {
    AsyncStorage.getItem('favoritos').then(valor => {
      const lista = valor ? JSON.parse(valor) : [];
      setFavorito(lista.includes(produto.id));
    });
  }, []);

  async function favoritar() {
    const valor = await AsyncStorage.getItem('favoritos');
    let lista = valor ? JSON.parse(valor) : [];

    if (lista.includes(produto.id)) {
      lista = lista.filter(id => id !== produto.id);
    } else {
      lista.push(produto.id);
    }

    await AsyncStorage.setItem('favoritos', JSON.stringify(lista));
    setFavorito(!favorito);
  }

  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      <Image source={{ uri: produto.image }} style={{ height: 300, resizeMode: 'contain' }} />
      <Text variant="titleLarge" style={{ marginTop: 15 }}>{produto.title}</Text>
      <Text variant="titleMedium" style={{ marginVertical: 10 }}>$ {produto.price}</Text>
      <Text>{produto.description}</Text>

      <Button mode="contained" onPress={favoritar} style={{ marginTop: 20 }}>
        {favorito ? 'Remover dos favoritos' : 'Favoritar'}
      </Button>
    </ScrollView>
  );
}