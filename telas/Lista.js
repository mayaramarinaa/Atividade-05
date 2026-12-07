import { useEffect, useState } from 'react';
import { FlatList, StyleSheet } from 'react-native';
import { Card } from 'react-native-paper';

export default function Lista({ navigation }) {
  const [produtos, setProdutos] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products/category/women's%20clothing")
      .then(resposta => resposta.json())
      .then(dados => setProdutos(dados));
  }, []);

  return (
    <FlatList
      data={produtos}
      keyExtractor={item => String(item.id)}
      contentContainerStyle={{ padding: 15 }}
      renderItem={({ item }) => (
        <Card
          style={styles.card}
          onPress={() => navigation.navigate('Detalhes', { produto: item })}
        >
          <Card.Cover source={{ uri: item.image }} resizeMode="contain" style={styles.foto} />
          <Card.Title title={item.title} subtitle={`$ ${item.price}`} titleNumberOfLines={2} />
        </Card>
      )}
    />
  );
}

const styles = StyleSheet.create({
  card: { marginBottom: 15 },
  foto: { backgroundColor: '#fff', height: 200 },
});