import { Asset } from 'expo-asset';
import { FlipType, SaveFormat, useImageManipulator } from 'expo-image-manipulator';
import { useEffect, useState } from 'react';
import { Button, Image, StyleSheet, Text, View } from 'react-native';


const IMAGE_SOURCE = require('@/assets/images/baker.jpg');

export default function ImageManipulatorScreen() {
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [isReady, setIsReady] = useState(false);
  
 
  const context = useImageManipulator(imageUri ?? '');

  const loadImageAsync = async () => {
    const asset = Asset.fromModule(IMAGE_SOURCE);
    await asset.downloadAsync();
    setImageUri(asset.localUri ?? asset.uri);
    setIsReady(true);
  };

  useEffect(() => {
    loadImageAsync();
  }, []);

  const rotateAndFlip = async () => {
    if (!context) return;
    
    
    context.rotate(90).flip(FlipType.Vertical);
    const renderedImage = await context.renderAsync();
    const result = await renderedImage.saveAsync({
      format: SaveFormat.PNG,
    });

    setImageUri(result.uri);
  };

  if (!isReady || !imageUri) {
    return (
      <View style={styles.container}>
        <Text>Loading image...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Image Manipulator</Text>
      <View style={styles.imageContainer}>
        <Image source={{ uri: imageUri }} style={styles.image} />
      </View>
      <View style={styles.buttonRow}>
        <Button title="Rotate & Flip" onPress={rotateAndFlip} />
        <Button title="Reset" onPress={loadImageAsync} color="red" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    fontFamily: 'Inter-Black', // You can use your new font here!
  },
  imageContainer: {
    marginVertical: 20,
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
  },
  image: {
    width: 250,
    height: 250,
    resizeMode: 'contain',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 10,
  }
});