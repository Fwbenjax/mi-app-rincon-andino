import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather, MaterialIcons } from '@expo/vector-icons';
import { router } from 'expo-router';

type OrderStatus = 'Asignado' | 'Recogido' | 'Entregado';

interface Order {
  id: string;
  orderNumber: string;
  status: OrderStatus;
  itemsCount: number;
  total: number;
  paymentMethod: string;
  customerName: string;
  initials: string;
  phone: string;
  address: string;
  distance: string;
}

export default function EntregasRepartidorScreen() {
  const [orders, setOrders] = useState<Order[]>([
    {
      id: '1', orderNumber: '#1845', status: 'Asignado', itemsCount: 4, total: 132.00, paymentMethod: 'Efectivo',
      customerName: 'Carlos López', initials: 'CL', phone: '+51 987 654 323', address: 'Av. Arequipa 789, Lince', distance: '2.5 km'
    },
    {
      id: '2', orderNumber: '#1844', status: 'Asignado', itemsCount: 3, total: 96.00, paymentMethod: 'Efectivo',
      customerName: 'Ana Martínez', initials: 'AM', phone: '+51 987 654 324', address: 'Calle Lima 321, Barranco', distance: '1.8 km'
    },
    {
      id: '3', orderNumber: '#1843', status: 'Recogido', itemsCount: 2, total: 45.00, paymentMethod: 'Tarjeta',
      customerName: 'Pedro Silva', initials: 'PS', phone: '+51 987 654 325', address: 'Jr. Puno 567, Surco', distance: '3.2 km'
    }
  ]);

  // Estados para el Modal
  const [isModalVisible, setModalVisible] = useState(false);
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);

  // Lógica para cambiar de Asignado -> Recogido
  const handleRecogido = (orderId: string) => {
    setOrders(prev => prev.map(order => 
      order.id === orderId ? { ...order, status: 'Recogido' } : order
    ));
  };

  // Abrir Modal para confirmar entrega
  const handleOpenModal = (orderId: string) => {
    setSelectedOrderId(orderId);
    setModalVisible(true);
  };

  // Confirmar la entrega y cerrar modal
  const handleConfirmEntrega = () => {
    if (selectedOrderId) {
      setOrders(prev => prev.map(order => 
        order.id === selectedOrderId ? { ...order, status: 'Entregado' } : order
      ));
    }
    setModalVisible(false);
    setSelectedOrderId(null);
  };

  // Filtrar y contar
  const activeOrders = orders.filter(o => o.status !== 'Entregado');
  const countPendientes = activeOrders.length;
  const countCompletadas = orders.filter(o => o.status === 'Entregado').length;

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      
      {/* CABECERA Y CONTADORES */}
      <View style={styles.header}>
        <View style={{ height: 40 }} />
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.headerTitle}>Mis Entregas</Text>
            <Text style={styles.headerSubtitle}>Pedidos asignados</Text>
          </View>
          <View style={styles.headerIconContainer}>
            <Feather name="truck" size={24} color="#FFFFFF" />
          </View>
        </View>

        <View style={styles.summaryCards}>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryNumber}>{countPendientes}</Text>
            <Text style={styles.summaryText}>Entregas Pendientes</Text>
          </View>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryNumber}>{countCompletadas}</Text>
            <Text style={styles.summaryText}>Completadas Hoy</Text>
          </View>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* LISTA DE PEDIDOS */}
        {activeOrders.map((order) => {
          const isRecogido = order.status === 'Recogido';
          
          return (
            <View key={order.id} style={styles.orderCard}>
              
              <View style={styles.orderHeader}>
                <View>
                  <View style={styles.orderNumberRow}>
                    <Text style={styles.orderNumber}>Pedido {order.orderNumber}</Text>
                    <View style={[styles.statusBadge, { backgroundColor: isRecogido ? '#F5EFE9' : '#FFF2E5' }]}>
                      <Text style={[styles.statusText, { color: isRecogido ? '#8A4C27' : '#D66827' }]}>{order.status}</Text>
                    </View>
                  </View>
                  <Text style={styles.itemsCount}>{order.itemsCount} productos</Text>
                </View>

                <View style={styles.priceContainer}>
                  <Text style={styles.totalPrice}>S/ {order.total.toFixed(2)}</Text>
                  <Text style={styles.paymentMethod}>{order.paymentMethod}</Text>
                </View>
              </View>

              <View style={styles.customerBox}>
                <View style={styles.customerHeader}>
                  <View style={styles.customerInfoLeft}>
                    <View style={styles.avatar}>
                      <Text style={styles.avatarText}>{order.initials}</Text>
                    </View>
                    <View>
                      <Text style={styles.customerName}>{order.customerName}</Text>
                      <View style={styles.phoneRow}>
                        <Feather name="phone-call" size={12} color="#8A7A6D" />
                        <Text style={styles.customerPhone}>{order.phone}</Text>
                      </View>
                    </View>
                  </View>
                  <TouchableOpacity style={styles.btnCall} activeOpacity={0.8}>
                    <Text style={styles.btnCallText}>Llamar</Text>
                  </TouchableOpacity>
                </View>

                <View style={styles.divider} />

                <View style={styles.locationRow}>
                  <Feather name="map-pin" size={16} color="#8A4C27" style={{ marginTop: 2 }} />
                  <View style={styles.locationTexts}>
                    <Text style={styles.addressText}>{order.address}</Text>
                    <Text style={styles.distanceText}>Distancia: {order.distance}</Text>
                  </View>
                </View>
              </View>

              <View style={styles.actionRow}>
                {/* Corrección de la paleta de colores */}
                {!isRecogido ? (
                  <TouchableOpacity 
                    style={[styles.btnPrimary, { backgroundColor: '#D66827' }]} // Naranja de acento para la primera fase
                    activeOpacity={0.8}
                    onPress={() => handleRecogido(order.id)}
                  >
                    <Feather name="check-circle" size={18} color="#FFFFFF" />
                    <Text style={styles.btnPrimaryText}>Pedido Recogido</Text>
                  </TouchableOpacity>
                ) : (
                  <TouchableOpacity 
                    style={[styles.btnPrimary, { backgroundColor: '#8A4C27' }]} // Café principal para la entrega final
                    activeOpacity={0.8}
                    onPress={() => handleOpenModal(order.id)}
                  >
                    <Feather name="check-circle" size={18} color="#FFFFFF" />
                    <Text style={styles.btnPrimaryText}>Marcar como Entregado</Text>
                  </TouchableOpacity>
                )}

                <TouchableOpacity style={styles.btnMap} activeOpacity={0.8} onPress={() => router.push('/mapa' as any)}>
                  <Feather name="map-pin" size={20} color="#2D1A0D" />
                </TouchableOpacity>
              </View>

            </View>
          );
        })}

        {activeOrders.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>¡No tienes entregas pendientes!</Text>
          </View>
        )}

      </ScrollView>

      {/* MODAL DE CONFIRMACIÓN DE ENTREGA */}
      <Modal visible={isModalVisible} transparent={true} animationType="fade" onRequestClose={() => setModalVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            
            <Text style={styles.modalTitle}>Confirmar Entrega</Text>
            <Text style={styles.modalText}>¿Deseas confirmar que este pedido ha sido entregado?</Text>

            <TouchableOpacity style={styles.btnPhoto} activeOpacity={0.8}>
              <Feather name="camera" size={18} color="#2D1A0D" />
              <Text style={styles.btnPhotoText}>Tomar Foto de Confirmación</Text>
            </TouchableOpacity>

            <View style={styles.modalButtonsRow}>
              <TouchableOpacity style={styles.btnCancelModal} activeOpacity={0.8} onPress={() => setModalVisible(false)}>
                <Text style={styles.btnCancelText}>Cancelar</Text>
              </TouchableOpacity>
              
              {/* Botón de confirmar con el color café de la paleta */}
              <TouchableOpacity style={styles.btnConfirmModal} activeOpacity={0.8} onPress={handleConfirmEntrega}>
                <Text style={styles.btnConfirmText}>Confirmar</Text>
              </TouchableOpacity>
            </View>

          </View>
        </View>
      </Modal>

      {/* NAVEGACIÓN INFERIOR */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItemActive}>
          <Feather name="truck" size={24} color="#FFFFFF" />
          <Text style={styles.navTextActive}>Entregas</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem} onPress={() => router.push('/mapa' as any)}>
          <Feather name="map-pin" size={24} color="#5C4A3D" />
          <Text style={styles.navText}>Mapa</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem} onPress={() => router.push('/perfil_repartidor' as any)}>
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
  summaryCards: { flexDirection: 'row', gap: 15 },
  summaryCard: { flex: 1, backgroundColor: '#A26540', padding: 15, borderRadius: 12 },
  summaryNumber: { fontSize: 24, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 4 },
  summaryText: { fontSize: 12, color: '#E8E0D5' },
  
  scrollContent: { padding: 20, paddingBottom: 40 },
  
  orderCard: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 18, marginBottom: 15, borderWidth: 1, borderColor: '#E8E0D5', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
  orderHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 },
  orderNumberRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  orderNumber: { fontSize: 16, fontWeight: 'bold', color: '#2D1A0D', marginRight: 10 },
  statusBadge: { paddingVertical: 4, paddingHorizontal: 8, borderRadius: 8 },
  statusText: { fontSize: 10, fontWeight: 'bold' },
  itemsCount: { fontSize: 13, color: '#8A7A6D' },
  priceContainer: { alignItems: 'flex-end' },
  totalPrice: { fontSize: 18, fontWeight: 'bold', color: '#8A4C27', marginBottom: 2 },
  paymentMethod: { fontSize: 12, color: '#2D1A0D' },

  customerBox: { backgroundColor: '#F5EFE9', padding: 15, borderRadius: 12, marginBottom: 15 },
  customerHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  customerInfoLeft: { flexDirection: 'row', alignItems: 'center' },
  avatar: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#E8E0D5', justifyContent: 'center', alignItems: 'center', marginRight: 10 },
  avatarText: { fontSize: 14, color: '#8A4C27', fontWeight: 'bold' },
  customerName: { fontSize: 15, fontWeight: 'bold', color: '#2D1A0D', marginBottom: 2 },
  phoneRow: { flexDirection: 'row', alignItems: 'center' },
  customerPhone: { fontSize: 12, color: '#5C4A3D', marginLeft: 4 },
  btnCall: { backgroundColor: '#8A4C27', paddingVertical: 8, paddingHorizontal: 16, borderRadius: 8 },
  btnCallText: { color: '#FFFFFF', fontSize: 12, fontWeight: 'bold' },
  
  divider: { height: 1, backgroundColor: '#E8E0D5', marginBottom: 12 },
  locationRow: { flexDirection: 'row', alignItems: 'flex-start' },
  locationTexts: { marginLeft: 10, flex: 1 },
  addressText: { fontSize: 13, color: '#2D1A0D', marginBottom: 4 },
  distanceText: { fontSize: 12, color: '#8A7A6D' },

  actionRow: { flexDirection: 'row', gap: 10 },
  btnPrimary: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 14, borderRadius: 12 },
  btnPrimaryText: { color: '#FFFFFF', fontSize: 15, fontWeight: 'bold', marginLeft: 8 },
  btnMap: { backgroundColor: '#E8E0D5', width: 50, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },

  emptyState: { alignItems: 'center', marginTop: 30 },
  emptyStateText: { color: '#8A7A6D', fontSize: 15 },

  // Estilos del Modal
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center', padding: 20 },
  modalContent: { backgroundColor: '#FFFFFF', borderRadius: 20, padding: 25, width: '100%', shadowColor: '#000', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.2, shadowRadius: 20, elevation: 10 },
  modalTitle: { fontSize: 20, fontWeight: 'bold', color: '#2D1A0D', marginBottom: 10 },
  modalText: { fontSize: 15, color: '#5C4A3D', marginBottom: 20, lineHeight: 22 },
  btnPhoto: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E8E0D5', paddingVertical: 14, borderRadius: 12, marginBottom: 20 },
  btnPhotoText: { color: '#2D1A0D', fontSize: 15, fontWeight: 'bold', marginLeft: 8 },
  modalButtonsRow: { flexDirection: 'row', gap: 15 },
  btnCancelModal: { flex: 1, backgroundColor: '#E8E0D5', paddingVertical: 14, borderRadius: 12, alignItems: 'center' },
  btnCancelText: { color: '#2D1A0D', fontSize: 15, fontWeight: 'bold' },
  // Actualizado para usar el café principal de la paleta
  btnConfirmModal: { flex: 1, backgroundColor: '#8A4C27', paddingVertical: 14, borderRadius: 12, alignItems: 'center' },
  btnConfirmText: { color: '#FFFFFF', fontSize: 15, fontWeight: 'bold' },

  bottomNav: { flexDirection: 'row', backgroundColor: '#FFFFFF', paddingVertical: 10, paddingHorizontal: 15, justifyContent: 'space-between', alignItems: 'center', borderTopWidth: 1, borderColor: '#E0E0E0' },
  navItem: { alignItems: 'center', justifyContent: 'center', paddingVertical: 8, paddingHorizontal: 12 },
  navItemActive: { alignItems: 'center', justifyContent: 'center', backgroundColor: '#8A4C27', paddingVertical: 8, paddingHorizontal: 20, borderRadius: 16 },
  navText: { fontSize: 12, color: '#6D3C1F', marginTop: 4 },
  navTextActive: { fontSize: 12, color: '#FFFFFF', marginTop: 4, fontWeight: 'bold' },
});