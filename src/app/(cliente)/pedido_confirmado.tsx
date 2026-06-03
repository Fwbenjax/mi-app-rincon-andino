import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons, Feather } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';

export default function PedidoConfirmadoScreen() {
  // Leemos el parámetro enviado desde el checkout
  const { method } = useLocalSearchParams();
  const isDelivery = method !== 'pickup'; // Por defecto será delivery

  // Datos dinámicos según el método
  const subtitle = isDelivery ? "Tu pedido llegará en 30-40 minutos" : "Tu pedido estará listo para recoger en 15-20 minutos";
  const orderNumber = isDelivery ? "#176506" : "#270810";
  const addressIcon = isDelivery ? "truck" : "home";
  const addressTitle = isDelivery ? "Dirección de entrega" : "Recoger en restaurante";
  const addressValue = isDelivery ? "" : "Av. Los Andes 456, Miraflores"; // Puedes agregar la dir de entrega simulada aquí
  
  const deliveryFeeLabel = isDelivery ? "Delivery" : "Recojo (gratis)";
  const deliveryFee = isDelivery ? 5.00 : 0.00;
  const subtotal = 35.00;
  const total = subtotal + deliveryFee;

  const footerMessage = isDelivery 
    ? "Puedes seguir el estado de tu pedido en tiempo real. Te notificaremos cuando el repartidor esté en camino."
    : "Te enviaremos una notificación cuando tu pedido esté listo para recoger en el restaurante.";

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* Cabecera de Éxito */}
        <View style={styles.successHeader}>
          <View style={styles.successIconContainer}>
            <MaterialIcons name="check-circle-outline" size={50} color="#FFFFFF" />
          </View>
          <Text style={styles.successTitle}>¡Pedido Confirmado!</Text>
          <Text style={styles.successSubtitle}>{subtitle}</Text>
        </View>

        {/* Tarjeta de Ticket */}
        <View style={styles.ticketCard}>
          
          <View style={styles.ticketHeader}>
            <Text style={styles.ticketHeaderTitle}>Número de Pedido</Text>
            <Text style={styles.ticketHeaderNumber}>{orderNumber}</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.ticketBody}>
            
            {/* Detalle 1: Dirección o Recojo */}
            <View style={styles.detailRow}>
              <Feather name={addressIcon} size={20} color="#8A4C27" style={styles.detailIcon} />
              <View style={styles.detailTextContainer}>
                <Text style={styles.detailTitle}>{addressTitle}</Text>
                {/* Si es recojo, muestra la dirección de la tienda */}
                {!isDelivery && <Text style={styles.detailValue}>{addressValue}</Text>}
              </View>
            </View>

            {/* Detalle 2: Pago */}
            <View style={styles.detailRow}>
              <Feather name="credit-card" size={20} color="#8A4C27" style={styles.detailIcon} />
              <View style={styles.detailTextContainer}>
                <Text style={styles.detailTitle}>Método de pago</Text>
                <Text style={styles.detailValue}>Efectivo</Text>
              </View>
            </View>

            <View style={styles.divider} />

            {/* Resumen de Costos */}
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Subtotal</Text>
              <Text style={styles.summaryLabel}>S/ {subtotal.toFixed(2)}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>{deliveryFeeLabel}</Text>
              <Text style={styles.summaryLabel}>S/ {deliveryFee.toFixed(2)}</Text>
            </View>
            
            <View style={styles.dividerLight} />
            
            <View style={styles.summaryRow}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>S/ {total.toFixed(2)}</Text>
            </View>

          </View>
        </View>

        {/* Mensaje Informativo Inferior */}
        <View style={styles.infoBox}>
          <Text style={styles.infoText}>{footerMessage}</Text>
        </View>

      </ScrollView>

      {/* Navegación Inferior */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItemActive} onPress={() => router.push('/perfil_cliente' as any)}>
          <MaterialIcons name="home" size={26} color="#FFFFFF" />
          <Text style={styles.navTextActive}>Inicio</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}
        onPress={() => router.push('/pedidos' as any)}>
          <MaterialIcons name="shopping-cart" size={26} color="#6D3C1F" />
          <Text style={styles.navText}>Pedidos</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}
        onPress={() => router.push('/perfil' as any)}>
          <MaterialIcons name="person-outline" size={26} color="#6D3C1F" />
          <Text style={styles.navText}>Perfil</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => router.push('/perfiles' as any)}>
          <MaterialIcons name="logout" size={26} color="#D32F2F" />
          <Text style={[styles.navText, { color: '#D32F2F' }]}>Salir</Text>
        </TouchableOpacity>
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAF7F2' },
  scrollContent: { padding: 20, paddingTop: 50, paddingBottom: 40 },
  
  // Encabezado
  successHeader: { alignItems: 'center', marginBottom: 30 },
  successIconContainer: { width: 80, height: 80, backgroundColor: '#8A4C27', borderRadius: 40, justifyContent: 'center', alignItems: 'center', marginBottom: 20 },
  successTitle: { fontSize: 24, fontWeight: 'bold', color: '#2D1A0D', marginBottom: 8 },
  successSubtitle: { fontSize: 14, color: '#5C4A3D', textAlign: 'center' },

  // Tarjeta Ticket
  ticketCard: { backgroundColor: '#FFFFFF', borderRadius: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.05, shadowRadius: 10, elevation: 3, marginBottom: 25 },
  ticketHeader: { padding: 20, alignItems: 'center' },
  ticketHeaderTitle: { fontSize: 13, color: '#5C4A3D', marginBottom: 8 },
  ticketHeaderNumber: { fontSize: 22, fontWeight: 'bold', color: '#8A4C27' },
  ticketBody: { padding: 20 },

  // Detalles e Íconos
  detailRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 20 },
  detailIcon: { marginRight: 15, marginTop: 2 },
  detailTextContainer: { flex: 1 },
  detailTitle: { fontSize: 14, color: '#5C4A3D', marginBottom: 4 },
  detailValue: { fontSize: 15, color: '#2D1A0D' },

  // Divisores
  divider: { height: 1, backgroundColor: '#E8E0D5', marginHorizontal: 20 },
  dividerLight: { height: 1, backgroundColor: '#F5EFE9', marginVertical: 15 },

  // Precios
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  summaryLabel: { fontSize: 14, color: '#5C4A3D' },
  totalLabel: { fontSize: 18, fontWeight: 'bold', color: '#2D1A0D' },
  totalValue: { fontSize: 18, fontWeight: 'bold', color: '#8A4C27' },

  // Caja Informativa
  infoBox: { backgroundColor: '#EBE2D5', padding: 20, borderRadius: 12 },
  infoText: { fontSize: 14, color: '#2D1A0D', lineHeight: 22 },

  // Navegación Inferior
  bottomNav: { flexDirection: 'row', backgroundColor: '#FFFFFF', paddingVertical: 10, paddingHorizontal: 15, justifyContent: 'space-between', alignItems: 'center', borderTopWidth: 2, borderTopColor: '#8A4C27' },
  navItem: { alignItems: 'center', justifyContent: 'center', paddingVertical: 8, paddingHorizontal: 12 },
  navItemActive: { alignItems: 'center', justifyContent: 'center', backgroundColor: '#8A4C27', paddingVertical: 8, paddingHorizontal: 20, borderRadius: 16 },
  navText: { fontSize: 12, color: '#6D3C1F', marginTop: 4 },
  navTextActive: { fontSize: 12, color: '#FFFFFF', marginTop: 4, fontWeight: 'bold' },
});