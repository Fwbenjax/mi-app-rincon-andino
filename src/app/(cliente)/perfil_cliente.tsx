import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons, Feather } from '@expo/vector-icons';
import { router } from 'expo-router'; 

export default function PerfilClienteScreen() {
  return (
    <SafeAreaView style={styles.container}>
      
      {/* Contenedor Superior (Fondo Café) */}
      <View style={styles.mainContent}>
        
        {/* Encabezado */}
        <View style={styles.header}>
          <Text style={styles.mainTitle}>Rincón Andino</Text>
          <View style={styles.divider} />
          <Text style={styles.subTitle}>Sabores Tradicionales de los Andes</Text>
        </View>

        {/* Imagen Destacada */}
        <Image
          // Reemplaza esta URL con require('../../assets/tu_imagen.jpg') cuando la tengas local
          source={{ uri: 'https://images.unsplash.com/photo-1541518763669-27fef04b14ea?q=80&w=1000&auto=format&fit=crop' }} 
          style={styles.heroImage}
          resizeMode="cover"
        />

        {/* Botones de Acción Principales */}
        <View style={styles.actionButtonsContainer}>
          
          <TouchableOpacity 
            style={styles.whiteButton}
            activeOpacity={0.8}
            onPress={() => router.push('/reservar_mesa')}
            
          >
            <MaterialIcons name="calendar-today" size={24} color="#6D3C1F" style={styles.buttonIcon} />
            <Text style={styles.whiteButtonText}>Reservar Mesa</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.orangeButton}
            activeOpacity={0.8}
            onPress={() => router.push('/menu_delivery' as any)}
          >
            <Feather name="shopping-bag" size={24} color="#FFFFFF" style={styles.buttonIcon} />
            <Text style={styles.orangeButtonText}>Pedir Delivery</Text>
          </TouchableOpacity>

        </View>
      </View>

      {/* Barra de Navegación Inferior (Bottom Bar) */}
      <View style={styles.bottomNav}>
        
        {/* Tab Activo: Inicio */}
        <TouchableOpacity style={styles.navItemActive}>
          <MaterialIcons name="home" size={26} color="#FFFFFF" />
          <Text style={styles.navTextActive}>Inicio</Text>
        </TouchableOpacity>

        {/* Tab: Pedidos */}
        <TouchableOpacity style={styles.navItem} onPress={() => router.push('/pedidos' as any)}>
          <MaterialIcons name="shopping-cart" size={26} color="#6D3C1F" />
          <Text style={styles.navText}>Pedidos</Text>
        </TouchableOpacity>

        {/* Tab: Perfil */}
        <TouchableOpacity style={styles.navItem} onPress={() => router.push('/perfil' as any)}>
          <MaterialIcons name="person-outline" size={26} color="#6D3C1F" />
          <Text style={styles.navText}>Perfil</Text>
        </TouchableOpacity>

        {/* Tab: Salir */}
        <TouchableOpacity style={styles.navItem} onPress={() => router.back()}>
          <MaterialIcons name="logout" size={26} color="#D32F2F" />
          <Text style={[styles.navText, { color: '#D32F2F' }]}>Salir</Text>
        </TouchableOpacity>

      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  mainContent: {
    flex: 1,
    backgroundColor: '#6D3C1F',
    paddingHorizontal: 20,
    paddingTop: 40,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  mainTitle: {
    fontSize: 38,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  divider: {
    width: 120,
    height: 3,
    backgroundColor: '#D66827',
    marginTop: 8,
    marginBottom: 12,
    borderRadius: 2,
  },
  subTitle: {
    fontSize: 15,
    color: '#FFFFFF',
    fontWeight: '300',
  },
  heroImage: {
    width: '100%',
    height: 220,
    borderRadius: 20,
    marginBottom: 30,
  },
  actionButtonsContainer: {
    width: '100%',
    gap: 16,
  },
  whiteButton: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 14,
  },
  whiteButtonText: {
    color: '#6D3C1F',
    fontSize: 18,
    fontWeight: 'bold',
  },
  orangeButton: {
    backgroundColor: '#D66827',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 14,
  },
  orangeButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  buttonIcon: {
    marginRight: 10,
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    paddingVertical: 10,
    paddingHorizontal: 15,
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderColor: '#E0E0E0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 10,
  },
  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  navItemActive: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#8A4C27',
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 16,
  },
  navText: {
    fontSize: 12,
    color: '#6D3C1F',
    marginTop: 4,
  },
  navTextActive: {
    fontSize: 12,
    color: '#FFFFFF',
    marginTop: 4,
    fontWeight: 'bold',
  },
});