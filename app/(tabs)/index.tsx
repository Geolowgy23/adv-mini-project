import React from 'react';
import { View, Text, ScrollView, StyleSheet, ImageBackground } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function App() {
  const numbers = Array.from({ length: 10 }, (_, i) => i + 1);

  return (
    <ImageBackground
      source={{
        uri: 'https://thumbs.dreamstime.com/z/background-mathematical-formulae-black-background-background-composed-hand-drawn-mathematical-formulae-vector-white-117778940.jpg?ct=jpeg',
      }}
      style={styles.bgImage}
      resizeMode="cover"
    >
      
      <LinearGradient
        colors={['rgba(0,0,0,0.9)', 'transparent', 'transparent', 'rgba(0,0,0,0.9)']}
        style={styles.gradientOverlay}
      />

      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}> Multiplication Table Generator </Text>
        <View style={styles.table}>
          {numbers.map(row => (
            <View key={row} style={styles.row}>
              {numbers.map(col => (
                <View key={col} style={styles.cell}>
                  <Text style={styles.cellText}>{`${row} × ${col} = ${row * col}`}</Text>
                </View>
              ))}
            </View>
          ))}
        </View>
      </ScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bgImage: {
    flex: 1,
  },
  gradientOverlay: {
    ...StyleSheet.absoluteFillObject, 
  },
  container: {
    paddingVertical: 20,
    paddingHorizontal: 10,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffffff',
    marginBottom: 20,
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  table: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 12,
    padding: 10,
    borderWidth: 1,
    borderColor: '#000000ff',
  },
  row: {
    flexDirection: 'row',
    marginBottom: 5,
  },
  cell: {
     backgroundColor: 'rgba(255, 255, 255, 0.9)',
    paddingVertical: 8,
    paddingHorizontal: 6,
    borderRadius: 8,
    margin: 3,
    minWidth: 90,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.5)',
    shadowColor: '#000',
    shadowOffset: { width: 2, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 3,
  },
   cellText: {
    fontSize: 14,
    color: '#000000', // changed to black
    textShadowColor: 'rgba(255, 255, 255, 0.3)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 1,

  },
});
