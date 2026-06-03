import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';

export default function HistorialCajaScreen() {
  const [searchQuery, setSearchQuery] = useState('');

  // Datos simulados de pedidos que ya fueron completados o despachados
  const historyOrders = [
    { id: '10', orderNumber: '#1843', status: 'Entregado', total: 45.00, paymentMethod: 'Efectivo', date: 'Hoy, 14:30', customerName: 'Lucía Fernández', driverName: 'Carlos Mendoza' },
    { id: '11', orderNumber: '#1842', status: 'Entregado', total: 112.50, paymentMethod: 'Tarjeta', date: 'Hoy, 13:15', customerName: 'Miguel Soto', driverName: 'Ana Torres' },
    { id: '12', orderNumber: '#1841', status: 'Despachado', total: 85.00, paymentMethod: 'Yape', date: 'Hoy, 12:40', customerName: 'Valeria Quispe', driverName: 'Carlos Mendoza' },
    { id: '13', orderNumber: '#1840', status: 'Entregado', total: 60.00, paymentMethod: 'Efectivo', date: 'Ayer, 21:10', customerName: 'Jorge Torres', driverName: 'Rosa Flores' },
  ];

  const filteredHistory = historyOrders.filter(order => 
    order.orderNumber.includes(searchQuery) || 
    order.customerName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      
      {/* CABECERA */}
      <View style={styles.header}>
        <View style={{ height: 40 }} />
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.headerTitle}>Historial</Text>
            <Text style={styles.headerSubtitle}>Pedidos finalizados</Text>
          </View>
          <View style={styles.headerIconContainer}>
            <Feather name="archive" size={24} color="#FFFFFF" />
          </View>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* BUSCADOR */}
        <View style={styles.searchContainer}>
          <Feather name="search" size={20} color="#8A7A6D" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar por cliente o # pedido..."
            placeholderTextColor="#8A7A6D"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        <Text style={styles.sectionTitle}>Últimos Despachos</Text>

        {/* LISTA DE HISTORIAL */}
        {filteredHistory.map((order) => (
          <View key={order.id} style={styles.historyCard}>
            
            <View style={styles.cardHeader}>
              <View>
                <Text style={styles.orderNumber}>{order.orderNumber}</Text>
                <Text style={styles.orderDate}>{order.date}</Text>
              </View>
              <View style={[
                styles.statusBadge, 
                { backgroundColor: order.status === 'Entregado' ? '#DCFCE7' : '#F5EFE9' }
              ]}>
                <Text style={[
                  styles.statusText, 
                  { color: order.status === 'Entregado' ? '#16A34A' : '#8A4C27' }
                ]}>{order.status}</Text>
              </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.detailsRow}>
              <View style={styles.detailBlock}>
                <Text style={styles.detailLabel}>Cliente</Text>
                <Text style={styles.detailValue}>{order.customerName}</Text>
              </View>
              <View style={styles.detailBlockRight}>
                <Text style={styles.detailLabel}>Total</Text>
                <Text style={styles.totalValue}>S/ {order.total.toFixed(2)}</Text>
              </View>
            </View>

            <View style={styles.detailsRow}>
              <View style={styles.detailBlock}>
                <Text style={styles.detailLabel}>Repartidor Asignado</Text>
                <View style={styles.driverRow}>
                  <Feather name="truck" size={14} color="#8A7A6D" style={{ marginRight: 6 }} />
                  <Text style={styles.detailValue}>{order.driverName}</Text>
                </View>
              </View>
              <View style={styles.detailBlockRight}>
                <Text style={styles.detailLabel}>Pago</Text>
                <Text style={styles.detailValue}>{order.paymentMethod}</Text>
              </View>
            </View>

          </View>
        ))}

        {filteredHistory.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>No se encontraron resultados.</Text>
          </View>
        )}

      </ScrollView>

      {/* NAVEGACIÓN INFERIOR */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem} onPress={() => router.push('/pedidos_caja' as any)}>
          <Feather name="clipboard" size={24} color="#5C4A3D" />
          <Text style={styles.navText}>Pedidos</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItemActive} onPress={() => router.push('/historial_caja' as any)}>
          <Feather name="package" size={24} color="#FFFFFF" />
          <Text style={styles.navTextActive}>Historial</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem} onPress={() => router.push('/perfil_caja' as any)}>
          <Feather name="user" size={24} color="#5C4A3D" />
          <Text style={styles.navText}>Perfil</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem} onPress={() => router.push('/perfiles' as any)}>
          <Feather name="log-out" size={24} color="#D32F2F" />
          <Text style={[styles.navText, { color: '#D32F2F' }]}>Salir</Text>
        </TouchableOpacity>
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAF7F2' },
  header: { backgroundColor: '#8A4C27', paddingHorizontal: 20, paddingBottom: 25 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  headerTitle: { fontSize: 26, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 4 },
  headerSubtitle: { fontSize: 14, color: '#E8E0D5' },
  headerIconContainer: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#A26540', justifyContent: 'center', alignItems: 'center' },
  
  scrollContent: { padding: 20, paddingBottom: 40 },
  
  searchContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', borderRadius: 12, paddingHorizontal: 15, height: 50, borderWidth: 1, borderColor: '#E8E0D5', marginBottom: 20 },
  searchIcon: { marginRight: 10 },
  searchInput: { flex: 1, fontSize: 15, color: '#2D1A0D' },
  
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#2D1A0D', marginBottom: 15 },
  
  historyCard: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 18, marginBottom: 15, borderWidth: 1, borderColor: '#E8E0D5', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  orderNumber: { fontSize: 18, fontWeight: 'bold', color: '#2D1A0D', marginBottom: 2 },
  orderDate: { fontSize: 12, color: '#8A7A6D' },
  statusBadge: { paddingVertical: 6, paddingHorizontal: 12, borderRadius: 8 },
  statusText: { fontSize: 12, fontWeight: 'bold' },
  
  divider: { height: 1, backgroundColor: '#F5EFE9', marginBottom: 15 },
  
  detailsRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  detailBlock: { flex: 1 },
  detailBlockRight: { alignItems: 'flex-end' },
  detailLabel: { fontSize: 12, color: '#8A7A6D', marginBottom: 4 },
  detailValue: { fontSize: 14, color: '#2D1A0D', fontWeight: '500' },
  totalValue: { fontSize: 16, fontWeight: 'bold', color: '#8A4C27' },
  driverRow: { flexDirection: 'row', alignItems: 'center' },

  emptyState: { alignItems: 'center', marginTop: 30 },
  emptyStateText: { color: '#8A7A6D', fontSize: 15 },

  bottomNav: { flexDirection: 'row', backgroundColor: '#FFFFFF', paddingVertical: 10, paddingHorizontal: 15, justifyContent: 'space-between', alignItems: 'center', borderTopWidth: 1, borderColor: '#E0E0E0' },
  navItem: { alignItems: 'center', justifyContent: 'center', paddingVertical: 8, paddingHorizontal: 12 },
  navItemActive: { alignItems: 'center', justifyContent: 'center', backgroundColor: '#8A4C27', paddingVertical: 8, paddingHorizontal: 20, borderRadius: 16 },
  navText: { fontSize: 12, color: '#6D3C1F', marginTop: 4 },
  navTextActive: { fontSize: 12, color: '#FFFFFF', marginTop: 4, fontWeight: 'bold' },
});