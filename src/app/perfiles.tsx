import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons'; 
import { router } from 'expo-router';

// Definimos la estructura exacta que tendrá cada perfil
interface Profile {
  id: string;
  title: string;
  subtitle: string;
  icon: keyof typeof MaterialIcons.glyphMap;
  route: string; // La ruta ahora es un string que coincide con el nombre del archivo
}

export default function PerfilesScreen() {
  
  // Arreglo de perfiles fuertemente tipado
  const profiles: Profile[] = [
    {
      id: '1',
      title: 'Cliente',
      subtitle: 'Realizar pedidos y reservaciones',
      icon: 'person',
      route: '/perfil_cliente', // <-- Apunta a tu archivo perfil_cliente.tsx
    },
    {
      id: '2',
      title: 'Administrador',
      subtitle: 'Gestión completa del sistema',
      icon: 'settings',
      route: '/panel_admin', // Crearás este archivo después
    },
    {
      id: '3',
      title: 'Caja',
      subtitle: 'Gestión de pedidos y asignaciones',
      icon: 'payment',
      route: '/pedidos_caja', // Crearás este archivo después
    },
    {
      id: '4',
      title: 'Repartidor',
      subtitle: 'Entregas y seguimiento de rutas',
      icon: 'two-wheeler',
      route: '/entregas', // Crearás este archivo después
    },
  ];

  // Componente de tarjeta tipado
  const renderProfileCard = ({ item }: { item: Profile }) => (
    <TouchableOpacity 
      style={styles.card} 
      activeOpacity={0.8}
      // Usamos router.push para navegar en Expo Router
      onPress={() => router.push(item.route as any)} 
    >
      <View style={styles.iconContainer}>
        <MaterialIcons name={item.icon} size={28} color="#4A2A18" />
      </View>
      
      <View style={styles.textContainer}>
        <Text style={styles.cardTitle}>{item.title}</Text>
        <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
      </View>

      <MaterialIcons name="chevron-right" size={24} color="#8A5A38" />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        
        {/* Encabezado */}
        <View style={styles.header}>
          <Text style={styles.mainTitle}>Rincón Andino</Text>
          <View style={styles.divider} />
          <Text style={styles.subTitle}>Sistema de Gestión</Text>
        </View>

        {/* Caja de instrucciones */}
        <View style={styles.instructionBox}>
          <View style={styles.instructionHeader}>
            <MaterialIcons name="person-outline" size={24} color="#FFF" />
            <Text style={styles.instructionTitle}>Selecciona tu perfil</Text>
          </View>
          <Text style={styles.instructionText}>Elige el tipo de acceso para continuar</Text>
        </View>

        {/* Lista de perfiles */}
        <FlatList
          data={profiles}
          keyExtractor={(item) => item.id}
          renderItem={renderProfileCard}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContainer}
        />
        
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#6D3C1F',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 40,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  mainTitle: {
    fontSize: 36,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  divider: {
    width: 120,
    height: 3,
    backgroundColor: '#C76A22',
    marginTop: 8,
    marginBottom: 12,
    borderRadius: 2,
  },
  subTitle: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '300',
  },
  instructionBox: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    marginBottom: 25,
  },
  instructionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  instructionTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  instructionText: {
    color: '#E0E0E0',
    fontSize: 14,
    marginLeft: 34, 
  },
  listContainer: {
    paddingBottom: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3, 
  },
  iconContainer: {
    backgroundColor: '#BA6022',
    padding: 12,
    borderRadius: 12,
    marginRight: 16,
  },
  textContainer: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2D1A0D',
    marginBottom: 4,
  },
  cardSubtitle: {
    fontSize: 13,
    color: '#666666',
  },
});