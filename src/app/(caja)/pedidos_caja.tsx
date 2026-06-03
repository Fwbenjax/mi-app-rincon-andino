import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';

type OrderStatus = 'Pendiente' | 'En Preparación' | 'Listo para Despacho' | 'Despachado';

interface OrderItem {
  name: string;
  qty: number;
}

interface Order {
  id: string;
  orderNumber: string;
  status: OrderStatus;
  total: number;
  paymentMethod: string;
  time: string;
  customerName: string;
  phone: string;
  address: string;
  items: OrderItem[];
}

export default function PedidosCajaScreen() {
  const [activeFilter, setActiveFilter] = useState('Todos');

  const filters = ['Todos', 'Pendiente', 'En Preparación', 'Listo para Despacho'];

  const [orders, setOrders] = useState<Order[]>([
    {
      id: '1', orderNumber: '#1847', status: 'Pendiente', total: 94.00, paymentMethod: 'Efectivo', time: 'hace 2 min',
      customerName: 'Juan Pérez', phone: '+51 987 654 321', address: 'Av. Los Andes 123, Miraflores',
      items: [{ name: 'Lomo Saltado', qty: 2 }, { name: 'Chicha Morada', qty: 2 }]
    },
    {
      id: '2', orderNumber: '#1846', status: 'En Preparación', total: 73.00, paymentMethod: 'Tarjeta', time: 'hace 8 min',
      customerName: 'María García', phone: '+51 987 654 322', address: 'Jr. Cusco 456, San Isidro',
      items: [{ name: 'Ceviche', qty: 1 }, { name: 'Ají de Gallina', qty: 1 }]
    },
    {
      id: '3', orderNumber: '#1845', status: 'Listo para Despacho', total: 132.00, paymentMethod: 'Efectivo', time: 'hace 15 min',
      customerName: 'Carlos López', phone: '+51 987 654 323', address: 'Av. Arequipa 789, Lince',
      items: [{ name: 'Pachamanca', qty: 2 }, { name: 'Pisco Sour', qty: 2 }]
    },
    {
      id: '4', orderNumber: '#1844', status: 'Listo para Despacho', total: 96.00, paymentMethod: 'Efectivo', time: 'hace 18 min',
      customerName: 'Ana Martínez', phone: '+51 987 654 324', address: 'Calle Lima 321, Barranco',
      items: [{ name: 'Anticuchos', qty: 3 }]
    }
  ]);

  const handleAdvanceStatus = (orderId: string, currentStatus: OrderStatus) => {
    // Si el estado actual es "Listo para Despacho", mostraremos la alerta antes de cambiarlo
    if (currentStatus === 'Listo para Despacho') {
      Alert.alert(
        "Pedido Asignado", 
        "El pedido ha sido asignado al repartidor exitosamente.",
        [{ text: "OK" }]
      );
    }

    setOrders(prevOrders => prevOrders.map(order => {
      if (order.id === orderId) {
        let newStatus: OrderStatus = currentStatus;
        if (currentStatus === 'Pendiente') newStatus = 'En Preparación';
        else if (currentStatus === 'En Preparación') newStatus = 'Listo para Despacho';
        else if (currentStatus === 'Listo para Despacho') newStatus = 'Despachado';
        return { ...order, status: newStatus };
      }
      return order;
    }));
  };

  const visibleOrders = orders.filter(order => {
    if (order.status === 'Despachado') return false; 
    if (activeFilter === 'Todos') return true;
    return order.status === activeFilter;
  });

  const countPendientes = orders.filter(o => o.status === 'Pendiente').length;
  const countPreparacion = orders.filter(o => o.status === 'En Preparación').length;
  const countListos = orders.filter(o => o.status === 'Listo para Despacho').length;

  const getStatusStyles = (status: OrderStatus) => {
    if (status === 'Listo para Despacho') {
      return { badgeBg: '#DCFCE7', badgeText: '#16A34A', btnBg: '#8A4C27', btnIcon: 'truck', btnText: 'Asignar a Repartidor' };
    } else if (status === 'En Preparación') {
      return { badgeBg: '#FFF2E5', badgeText: '#D66827', btnBg: '#A26540', btnIcon: 'check-circle', btnText: 'Marcar como Listo' };
    } else { 
      return { badgeBg: '#F5EFE9', badgeText: '#8A4C27', btnBg: '#D66827', btnIcon: 'clock', btnText: 'Iniciar Preparación' };
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      
      <View style={styles.header}>
        <View style={{ height: 40 }} />
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.headerTitle}>Gestión de Pedidos</Text>
            <Text style={styles.headerSubtitle}>Recepción y control</Text>
          </View>
          <TouchableOpacity style={styles.headerIconContainer}>
            <Feather name="clipboard" size={24} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        <View style={styles.summaryCards}>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryNumber}>{countPendientes}</Text>
            <Text style={styles.summaryText}>Pendientes</Text>
          </View>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryNumber}>{countPreparacion}</Text>
            <Text style={styles.summaryText}>En Preparación</Text>
          </View>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryNumber}>{countListos}</Text>
            <Text style={styles.summaryText}>Listos</Text>
          </View>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        <View style={styles.filtersWrapper}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filtersContainer}>
            {filters.map((filter, index) => {
              const isActive = activeFilter === filter;
              return (
                <TouchableOpacity
                  key={index}
                  style={[styles.filterBadge, isActive && styles.filterBadgeActive]}
                  onPress={() => setActiveFilter(filter)}
                  activeOpacity={0.8}
                >
                  <Text style={[styles.filterText, isActive && styles.filterTextActive]}>{filter}</Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {visibleOrders.map((order) => {
          const config = getStatusStyles(order.status);
          
          return (
            <View key={order.id} style={styles.orderCard}>
              <View style={styles.orderHeader}>
                <View>
                  <View style={styles.orderNumberRow}>
                    <Text style={styles.orderNumber}>{order.orderNumber}</Text>
                    <View style={[styles.statusBadge, { backgroundColor: config.badgeBg }]}>
                      <Text style={[styles.statusText, { color: config.badgeText }]}>{order.status}</Text>
                    </View>
                  </View>
                  <View style={styles.timeRow}>
                    <Feather name="clock" size={12} color="#8A7A6D" />
                    <Text style={styles.timeText}>{order.time}</Text>
                  </View>
                </View>

                <View style={styles.priceContainer}>
                  <Text style={styles.totalPrice}>S/ {order.total.toFixed(2)}</Text>
                  <Text style={styles.paymentMethod}>{order.paymentMethod}</Text>
                </View>
              </View>

              <View style={styles.customerBox}>
                <View style={styles.customerRow}>
                  <Feather name="user" size={14} color="#8A4C27" />
                  <Text style={styles.customerText}>{order.customerName}</Text>
                </View>
                <View style={styles.customerRow}>
                  <Feather name="phone" size={14} color="#8A4C27" />
                  <Text style={styles.customerText}>{order.phone}</Text>
                </View>
                <View style={[styles.customerRow, { marginBottom: 0 }]}>
                  <Feather name="map-pin" size={14} color="#8A4C27" />
                  <Text style={styles.customerText}>{order.address}</Text>
                </View>
              </View>

              <Text style={styles.productsTitle}>Productos:</Text>
              {order.items.map((item, index) => (
                <View key={index} style={styles.productRow}>
                  <Text style={styles.productName}>{item.name}</Text>
                  <Text style={styles.productQty}>x{item.qty}</Text>
                </View>
              ))}

              <TouchableOpacity 
                style={[styles.actionBtn, { backgroundColor: config.btnBg }]}
                activeOpacity={0.8}
                onPress={() => handleAdvanceStatus(order.id, order.status)}
              >
                <Feather name={config.btnIcon as any} size={18} color="#FFFFFF" />
                <Text style={styles.actionBtnText}>{config.btnText}</Text>
              </TouchableOpacity>
            </View>
          );
        })}

        {visibleOrders.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>No hay pedidos en esta categoría</Text>
          </View>
        )}

      </ScrollView>

      {/* Navegación Inferior Actualizada */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItemActive}>
          <Feather name="clipboard" size={24} color="#FFFFFF" />
          <Text style={styles.navTextActive}>Pedidos</Text>
        </TouchableOpacity>

        {/* Clic hacia Historial */}
        <TouchableOpacity style={styles.navItem} onPress={() => router.push('/historial_caja' as any)}>
          <Feather name="package" size={24} color="#5C4A3D" />
          <Text style={styles.navText}>Historial</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem}onPress={() => router.push('/perfil_caja' as any)}>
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
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  headerTitle: { fontSize: 26, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 4 },
  headerSubtitle: { fontSize: 14, color: '#E8E0D5' },
  headerIconContainer: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#A26540', justifyContent: 'center', alignItems: 'center' },
  summaryCards: { flexDirection: 'row', gap: 10 },
  summaryCard: { flex: 1, backgroundColor: '#A26540', padding: 12, borderRadius: 12, alignItems: 'center' },
  summaryNumber: { fontSize: 22, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 4 },
  summaryText: { fontSize: 11, color: '#E8E0D5', textAlign: 'center' },
  scrollContent: { padding: 20, paddingBottom: 40 },
  filtersWrapper: { marginBottom: 20 },
  filtersContainer: { gap: 10 },
  filterBadge: { backgroundColor: '#FFFFFF', paddingVertical: 8, paddingHorizontal: 16, borderRadius: 20, borderWidth: 1, borderColor: '#E8E0D5' },
  filterBadgeActive: { backgroundColor: '#8A4C27', borderColor: '#8A4C27' },
  filterText: { color: '#5C4A3D', fontSize: 14, fontWeight: 'bold' },
  filterTextActive: { color: '#FFFFFF' },
  orderCard: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 18, marginBottom: 15, borderWidth: 1, borderColor: '#E8E0D5', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
  orderHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 },
  orderNumberRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  orderNumber: { fontSize: 18, fontWeight: 'bold', color: '#2D1A0D', marginRight: 10 },
  statusBadge: { paddingVertical: 4, paddingHorizontal: 8, borderRadius: 8 },
  statusText: { fontSize: 10, fontWeight: 'bold' },
  timeRow: { flexDirection: 'row', alignItems: 'center' },
  timeText: { fontSize: 12, color: '#8A7A6D', marginLeft: 4 },
  priceContainer: { alignItems: 'flex-end' },
  totalPrice: { fontSize: 18, fontWeight: 'bold', color: '#8A4C27', marginBottom: 4 },
  paymentMethod: { fontSize: 12, color: '#2D1A0D' },
  customerBox: { backgroundColor: '#F5EFE9', padding: 12, borderRadius: 12, marginBottom: 15 },
  customerRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  customerText: { fontSize: 13, color: '#2D1A0D', marginLeft: 10 },
  productsTitle: { fontSize: 13, color: '#5C4A3D', marginBottom: 10 },
  productRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  productName: { fontSize: 14, color: '#2D1A0D' },
  productQty: { fontSize: 14, color: '#5C4A3D' },
  actionBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 14, borderRadius: 12, marginTop: 15 },
  actionBtnText: { color: '#FFFFFF', fontSize: 15, fontWeight: 'bold', marginLeft: 8 },
  emptyState: { alignItems: 'center', marginTop: 30 },
  emptyStateText: { color: '#8A7A6D', fontSize: 15 },
  bottomNav: { flexDirection: 'row', backgroundColor: '#FFFFFF', paddingVertical: 10, paddingHorizontal: 15, justifyContent: 'space-between', alignItems: 'center', borderTopWidth: 1, borderColor: '#E0E0E0' },
  navItem: { alignItems: 'center', justifyContent: 'center', paddingVertical: 8, paddingHorizontal: 12 },
  navItemActive: { alignItems: 'center', justifyContent: 'center', backgroundColor: '#8A4C27', paddingVertical: 8, paddingHorizontal: 20, borderRadius: 16 },
  navText: { fontSize: 12, color: '#6D3C1F', marginTop: 4 },
  navTextActive: { fontSize: 12, color: '#FFFFFF', marginTop: 4, fontWeight: 'bold' },
});