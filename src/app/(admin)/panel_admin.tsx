import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons, Feather } from '@expo/vector-icons';
import { router } from 'expo-router';

interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  total: number;
  time: string;
  status: 'En camino' | 'Preparando' | 'Listo' | 'Entregado';
}

export default function PanelAdminScreen() {

  const recentOrders: Order[] = [
    { id: '47', orderNumber: '#1847', customerName: 'Juan Pérez', total: 142.00, time: '10 min', status: 'En camino' },
    { id: '46', orderNumber: '#1846', customerName: 'María García', total: 89.50, time: '15 min', status: 'Preparando' },
    { id: '45', orderNumber: '#1845', customerName: 'Carlos López', total: 215.00, time: '5 min', status: 'Listo' },
    { id: '44', orderNumber: '#1844', customerName: 'Ana Martínez', total: 67.00, time: 'hace 2 min', status: 'Entregado' },
  ];

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'En camino':
        return { bg: '#FFF2E5', text: '#D66827' }; 
      case 'Preparando':
        return { bg: '#E8E0D5', text: '#5C4A3D' }; 
      case 'Listo':
        return { bg: '#F5EFE9', text: '#8A4C27' }; 
      case 'Entregado':
        return { bg: '#DCFCE7', text: '#16A34A' }; 
      default:
        return { bg: '#E8E0D5', text: '#5C4A3D' };
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      
      <View style={styles.header}>
        <View style={{ height: 40 }} />
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.headerTitle}>Panel de Control</Text>
            <Text style={styles.headerSubtitle}>Vista general del negocio</Text>
          </View>
          <View style={styles.headerIconContainer}>
            <Feather name="trending-up" size={24} color="#FFFFFF" />
          </View>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        <View style={styles.metricsGrid}>
          
          <View style={styles.metricCard}>
            <View style={[styles.iconBox, { backgroundColor: '#DCFCE7' }]}>
              <Feather name="dollar-sign" size={20} color="#16A34A" />
            </View>
            <Text style={styles.metricValue}>S/ 2,845.00</Text>
            <Text style={styles.metricLabel}>Ventas del Día</Text>
            <Text style={[styles.metricTrend, { color: '#16A34A' }]}>↑ +12.5%</Text>
          </View>

          <View style={styles.metricCard}>
            <View style={[styles.iconBox, { backgroundColor: '#F5EFE9' }]}>
              <Feather name="shopping-cart" size={20} color="#8A4C27" />
            </View>
            <Text style={styles.metricValue}>18</Text>
            <Text style={styles.metricLabel}>Pedidos Activos</Text>
            <Text style={[styles.metricTrend, { color: '#16A34A' }]}>↑ +3</Text>
          </View>

          <View style={styles.metricCard}>
            <View style={[styles.iconBox, { backgroundColor: '#FFF2E5' }]}>
              <Feather name="users" size={20} color="#D66827" />
            </View>
            <Text style={styles.metricValue}>5/8</Text>
            <Text style={styles.metricLabel}>Repartidores Activos</Text>
            <Text style={styles.metricTrendNeutral}>62%</Text>
          </View>

          <View style={styles.metricCard}>
            <View style={[styles.iconBox, { backgroundColor: '#FEE2E2' }]}>
              <Feather name="package" size={20} color="#DC2626" />
            </View>
            <Text style={styles.metricValue}>7</Text>
            <Text style={styles.metricLabel}>Productos Bajo Stock</Text>
            <Text style={[styles.metricTrend, { color: '#DC2626' }]}>↓ -2</Text>
          </View>

        </View>

        <Text style={styles.sectionTitle}>Acciones Rápidas</Text>
        <View style={styles.quickActionsContainer}>
          
          <TouchableOpacity style={styles.quickActionBtn} activeOpacity={0.7}
          onPress={() => router.push('/usuarios_admin' as any)}>
            <Feather name="users" size={24} color="#8A4C27" style={styles.quickActionIcon} />
            <Text style={styles.quickActionText}>Gestionar Usuarios</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.quickActionBtn} activeOpacity={0.7}
          onPress={() => router.push('/inventario_admin' as any)}>
            <Feather name="package" size={24} color="#8A4C27" style={styles.quickActionIcon} />
            <Text style={styles.quickActionText}>Ver Inventario</Text>
          </TouchableOpacity>

        </View>

        <Text style={styles.sectionTitle}>Pedidos Recientes</Text>
        
        {recentOrders.map((order) => {
          const statusStyle = getStatusStyle(order.status);
          return (
            <TouchableOpacity key={order.id} style={styles.orderCard} activeOpacity={0.7}>
              
              <View style={styles.orderCardTop}>
                <View style={styles.orderAvatar}>
                  <Text style={styles.orderAvatarText}>{order.id}</Text>
                </View>
                
                <View style={styles.orderInfo}>
                  <Text style={styles.orderCustomer}>{order.customerName}</Text>
                  <Text style={styles.orderNumber}>{order.orderNumber}</Text>
                </View>
                
                <View style={styles.orderPricing}>
                  <Text style={styles.orderTotal}>S/ {order.total.toFixed(2)}</Text>
                  <Text style={styles.orderTime}>{order.time}</Text>
                </View>
              </View>

              <View style={[styles.statusBadge, { backgroundColor: statusStyle.bg }]}>
                <Text style={[styles.statusText, { color: statusStyle.text }]}>{order.status}</Text>
              </View>

            </TouchableOpacity>
          );
        })}

      </ScrollView>

      <View style={styles.bottomNav}>
        
        <TouchableOpacity style={styles.navItemActive}
        onPress={() => router.push('/panel_admin' as any)}>
          <Feather name="trending-up" size={24} color="#FFFFFF" />
          <Text style={styles.navTextActive}>Panel</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem}
        onPress={() => router.push('/usuarios_admin' as any)}>
          <Feather name="users" size={24} color="#5C4A3D" />
          <Text style={styles.navText}>Usuarios</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem}
        onPress={() => router.push('/inventario_admin' as any)}>
          <Feather name="package" size={24} color="#5C4A3D" />
          <Text style={styles.navText}>Inventario</Text>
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
  container: {
    flex: 1,
    backgroundColor: '#FAF7F2',
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    backgroundColor: '#8A4C27',
    paddingHorizontal: 20,
    paddingBottom: 25,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#E8E0D5',
  },
  headerIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#A26540', 
    justifyContent: 'center',
    alignItems: 'center',
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: -10, 
    marginBottom: 10,
  },
  metricCard: {
    width: '48%', 
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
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
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  metricValue: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2D1A0D',
    marginBottom: 4,
  },
  metricLabel: {
    fontSize: 12,
    color: '#5C4A3D',
    marginBottom: 8,
  },
  metricTrend: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  metricTrendNeutral: {
    fontSize: 12,
    color: '#8A7A6D',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2D1A0D',
    marginTop: 10,
    marginBottom: 15,
  },
  quickActionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  quickActionBtn: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 15,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E8E0D5',
  },
  quickActionIcon: {
    marginBottom: 10,
  },
  quickActionText: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#2D1A0D',
    textAlign: 'center',
  },
  orderCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 15,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E8E0D5',
  },
  orderCardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  orderAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F5EFE9',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  orderAvatarText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#8A4C27',
  },
  orderInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  orderCustomer: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#2D1A0D',
    marginBottom: 2,
  },
  orderNumber: {
    fontSize: 12,
    color: '#8A7A6D',
  },
  orderPricing: {
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  orderTotal: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#2D1A0D',
    marginBottom: 2,
  },
  orderTime: {
    fontSize: 12,
    color: '#8A7A6D',
  },
  statusBadge: {
    alignSelf: 'flex-start',
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 11,
    fontWeight: 'bold',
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