import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons, Feather } from '@expo/vector-icons';
import { router } from 'expo-router';

// Interfaz para cuando decidas agregar datos reales
interface Order {
  id: string;
  date: string;
  total: number;
  status: string;
}

export default function PedidosScreen() {
  // Estado inicial vacío para mostrar el diseño de tu captura.
  // Cambia este arreglo a uno con datos para probar cómo se ve la lista llena.
  const [orders, setOrders] = useState<Order[]>([]);

  // Función para renderizar cada pedido (cuando haya datos)
  const renderOrderItem = ({ item }: { item: Order }) => (
    <View style={styles.orderCard}>
      <View style={styles.orderHeader}>
        <Text style={styles.orderId}>Pedido {item.id}</Text>
        <Text style={styles.orderStatus}>{item.status}</Text>
      </View>
      <Text style={styles.orderDate}>{item.date}</Text>
      <Text style={styles.orderTotal}>Total: S/ {item.total.toFixed(2)}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      
      {/* Cabecera Superior */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Mis Pedidos</Text>
        <Text style={styles.headerSubtitle}>Historial de pedidos</Text>
      </View>

      {/* Contenido Principal */}
      <View style={styles.content}>
        {orders.length === 0 ? (
          // Estado Vacío (Coincide con tu diseño)
          <View style={styles.emptyStateContainer}>
            <Text style={styles.emptyStateText}>No tienes pedidos recientes</Text>
          </View>
        ) : (
          // Lista de Pedidos
          <FlatList
            data={orders}
            keyExtractor={(item) => item.id}
            renderItem={renderOrderItem}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.listContainer}
          />
        )}
      </View>

      {/* Barra de Navegación Inferior */}
      <View style={styles.bottomNav}>
        
        {/* Tab: Inicio (Inactivo) */}
        <TouchableOpacity style={styles.navItem} onPress={() => router.push('/perfil_cliente' as any)}>
          <MaterialIcons name="home" size={26} color="#6D3C1F" />
          <Text style={styles.navText}>Inicio</Text>
        </TouchableOpacity>

        {/* Tab Activo: Pedidos */}
        <TouchableOpacity style={styles.navItemActive}
        onPress={() => router.push('/pedidos' as any)}>
          <MaterialIcons name="shopping-cart" size={26} color="#FFFFFF" />
          <Text style={styles.navTextActive}>Pedidos</Text>
        </TouchableOpacity>

        {/* Tab: Perfil (Inactivo) */}
        <TouchableOpacity style={styles.navItem} onPress={() => router.push('/perfil' as any)}>
          <MaterialIcons name="person-outline" size={26} color="#6D3C1F" />
          <Text style={styles.navText}>Perfil</Text>
        </TouchableOpacity>

        {/* Tab: Salir (Inactivo) */}
        <TouchableOpacity style={styles.navItem} onPress={() => router.push('/perfiles' as any)}>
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
    backgroundColor: '#FAF7F2', // Fondo crema
  },
  
  // Estilos de la Cabecera
  header: {
    backgroundColor: '#8A4C27', // Fondo café
    paddingHorizontal: 20,
    paddingTop: 40,
    paddingBottom: 30,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#E8E0D5',
  },

  // Área de Contenido Central
  content: {
    flex: 1,
  },
  emptyStateContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  emptyStateText: {
    fontSize: 16,
    color: '#5C4A3D', // Color café grisáceo sutil
  },

  // Estilos de la Lista (para cuando haya datos)
  listContainer: {
    padding: 20,
  },
  orderCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#E8E0D5',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  orderId: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2D1A0D',
  },
  orderStatus: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#8A4C27',
  },
  orderDate: {
    fontSize: 14,
    color: '#5C4A3D',
    marginBottom: 8,
  },
  orderTotal: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#D66827',
  },

  // Barra de Navegación Inferior
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    paddingVertical: 10,
    paddingHorizontal: 15,
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 2,
    borderTopColor: '#8A4C27', // Línea superior naranja/café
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