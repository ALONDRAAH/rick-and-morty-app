import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  Button,
} from "react-native";
import { addFavorite, removeFavorite, isFavorite } from "../storage/favorites";

export default function CharacterDetailScreen({ route, navigation }) {
  const { character } = route.params;
  const [favorite, setFavorite] = useState(false);

  useEffect(() => {
    const checkFavorite = async () => {
      const fav = await isFavorite(character.id);
      setFavorite(fav);
    };
    checkFavorite();
  }, []);

  const toggleFavorite = async () => {
    if (favorite) {
      await removeFavorite(character.id);
      setFavorite(false);
    } else {
      await addFavorite(character);
      setFavorite(true);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={{ uri: character.image }} style={styles.image} />
      <Text style={styles.name}>{character.name}</Text>
      <Text style={styles.info}>Especie: {character.species}</Text>
      <Text style={styles.info}>Estado: {character.status}</Text>
      <Text style={styles.info}>Género: {character.gender}</Text>
      <Text style={styles.info}>Origen: {character.origin.name}</Text>
      <Text style={styles.info}>Ubicación: {character.location.name}</Text>

      <Button
        title={favorite ? "Quitar de Favoritos" : "Agregar a Favoritos"}
        onPress={toggleFavorite}
      />
      <Button title="Volver a la lista" onPress={() => navigation.goBack()} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    padding: 20,
  },
  image: {
    width: 250,
    height: 250,
    borderRadius: 125,
    marginBottom: 20,
  },
  name: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 10,
  },
  info: {
    fontSize: 18,
    marginBottom: 5,
  },
});
