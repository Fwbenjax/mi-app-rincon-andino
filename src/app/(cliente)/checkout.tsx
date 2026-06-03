import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  ScrollView, 
  TextInput, 
  KeyboardAvoidingView, 
  Platform 
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons, Feather } from '@expo/vector-icons';
import { router } from 'expo-router';

export default function CheckoutScreen() {
  const [deliveryMethod, setDeliveryMethod] = useState<'delivery' | 'pickup'>('delivery');
  const [paymentMethod, setPaymentMethod] = useState<'efectivo' | 'tarjeta'>('efectivo');

  // Cálculo dinámico de totales
  const subtotal = 35.00;
  const deliveryFee = deliveryMethod === 'delivery' ? 5.00 : 0.00;
  const total = subtotal + deliveryFee;

  return (
    <SafeAreaView style={styles.container}>
      
      {/* Cabecera */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <MaterialIcons name="chevron-left" size={32} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Checkout</Text>
        <View style={styles.spacer} />
      </View>

      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          
          {/* Método de Entrega */}
          <Text style={styles.sectionTitle}>Método de entrega</Text>
          <View style={styles.deliveryMethodsContainer}>
            <TouchableOpacity 
              style={[styles.methodCard, deliveryMethod === 'delivery' && styles.methodCardActive]}
              onPress={() => setDeliveryMethod('delivery')}
              activeOpacity={0.8}
            >
              <Feather name="truck" size={24} color={deliveryMethod === 'delivery' ? '#8A4C27' : '#5C4A3D'} />
              <Text style={[styles.methodTitle, deliveryMethod === 'delivery' && styles.textActive]}>Delivery</Text>
              <Text style={styles.methodSubtitle}>30-40 min</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.methodCard, deliveryMethod === 'pickup' && styles.methodCardActive]}
              onPress={() => setDeliveryMethod('pickup')}
              activeOpacity={0.8}
            >
              <Feather name="shopping-bag" size={24} color={deliveryMethod === 'pickup' ? '#8A4C27' : '#5C4A3D'} />
              <Text style={[styles.methodTitle, deliveryMethod === 'pickup' && styles.textActive]}>Recoger</Text>
              <Text style={styles.methodSubtitle}>15-20 min</Text>
            </TouchableOpacity>
          </View>

          {/* Información de Contacto */}
          <Text style={styles.sectionTitle}>Información de contacto</Text>
          <TextInput
            style={styles.input}
            placeholder="Nombre completo"
            placeholderTextColor="#A89F96"
          />
          <TextInput
            style={[styles.input, { marginTop: 15 }]}
            placeholder="Teléfono"
            placeholderTextColor="#A89F96"
            keyboardType="phone-pad"
          />

          {/* RENDERIZADO CONDICIONAL: Dirección vs Punto de Recojo */}
          {deliveryMethod === 'delivery' ? (
            <View style={{ marginTop: 25 }}>
              <View style={styles.sectionTitleRow}>
                <Feather name="map-pin" size={18} color="#2D1A0D" />
                <Text style={[styles.sectionTitle, { marginBottom: 0, marginLeft: 8 }]}>Dirección de entrega</Text>
              </View>
              <TextInput
                style={[styles.input, { marginTop: 15 }]}
                placeholder="Calle, número, distrito"
                placeholderTextColor="#A89F96"
              />
            </View>
          ) : (
            <View style={{ marginTop: 25 }}>
              <View style={styles.sectionTitleRow}>
                <Feather name="home" size={18} color="#2D1A0D" />
                <Text style={[styles.sectionTitle, { marginBottom: 0, marginLeft: 8 }]}>Punto de recojo</Text>
              </View>
              <View style={styles.pickupBox}>
                <Text style={styles.pickupTitle}>Rincón Andino - Local Principal</Text>
                <Text style={styles.pickupText}>Av. Los Andes 456, Miraflores</Text>
                <Text style={styles.pickupText}>Lunes a Domingo: 12:00 PM - 10:00 PM</Text>
              </View>
            </View>
          )}

          {/* Método de Pago */}
          <View style={[styles.sectionTitleRow, { marginTop: 25, marginBottom: 15 }]}>
            <Feather name="credit-card" size={18} color="#2D1A0D" />
            <Text style={[styles.sectionTitle, { marginBottom: 0, marginLeft: 8 }]}>Método de pago</Text>
          </View>
          
          <TouchableOpacity 
            style={[styles.radioCard, paymentMethod === 'efectivo' && styles.radioCardActive]}
            onPress={() => setPaymentMethod('efectivo')}
            activeOpacity={0.8}
          >
            <View style={[styles.radioOuter, paymentMethod === 'efectivo' && styles.radioOuterActive]}>
              {paymentMethod === 'efectivo' ? <View style={styles.radioInner} /> : null}
            </View>
            <Text style={styles.radioText}>Efectivo</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.radioCard, paymentMethod === 'tarjeta' && styles.radioCardActive]}
            onPress={() => setPaymentMethod('tarjeta')}
            activeOpacity={0.8}
          >
            <View style={[styles.radioOuter, paymentMethod === 'tarjeta' && styles.radioOuterActive]}>
              {paymentMethod === 'tarjeta' ? <View style={styles.radioInner} /> : null}
            </View>
            <Text style={styles.radioText}>Tarjeta / Yape</Text>
          </TouchableOpacity>

        </ScrollView>
      </KeyboardAvoidingView>

      {/* Resumen del Pedido y Botón Confirmar */}
      <View style={styles.footerSummary}>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Subtotal</Text>
          <Text style={styles.summaryValue}>S/ {subtotal.toFixed(2)}</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>{deliveryMethod === 'delivery' ? 'Delivery' : 'Recojo'}</Text>
          <Text style={styles.summaryValue}>{deliveryFee > 0 ? `S/ ${deliveryFee.toFixed(2)}` : 'S/ 0.00'}</Text>
        </View>
        
        <View style={styles.summaryDivider} />
        
        <View style={styles.summaryRow}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalValue}>S/ {total.toFixed(2)}</Text>
        </View>

        <TouchableOpacity 
          style={styles.confirmButton} 
          activeOpacity={0.9}
          // Navegamos pasando el método seleccionado como parámetro
          onPress={() => router.push({ pathname: '/pedido_confirmado', params: { method: deliveryMethod } } as any)}
        >
          <Text style={styles.confirmButtonText}>Confirmar Pedido</Text>
        </TouchableOpacity>
      </View>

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
  header: { backgroundColor: '#8A4C27', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 15, paddingHorizontal: 10 },
  backButton: { padding: 5 },
  headerTitle: { color: '#FFFFFF', fontSize: 20, fontWeight: 'bold' },
  spacer: { width: 42 },
  scrollContent: { padding: 20, paddingBottom: 40 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: '#2D1A0D', marginBottom: 15 },
  sectionTitleRow: { flexDirection: 'row', alignItems: 'center' },
  
  deliveryMethodsContainer: { flexDirection: 'row', gap: 15, marginBottom: 25 },
  methodCard: { flex: 1, backgroundColor: '#FFFFFF', borderWidth: 1.5, borderColor: '#E8E0D5', borderRadius: 12, padding: 15, alignItems: 'center', justifyContent: 'center' },
  methodCardActive: { backgroundColor: '#F5EFE9', borderColor: '#8A4C27' },
  methodTitle: { fontSize: 14, fontWeight: 'bold', color: '#5C4A3D', marginTop: 10, marginBottom: 2 },
  methodSubtitle: { fontSize: 12, color: '#A89F96' },
  textActive: { color: '#8A4C27' },

  input: { backgroundColor: '#FFFFFF', borderWidth: 1.5, borderColor: '#E8E0D5', borderRadius: 12, paddingHorizontal: 15, paddingVertical: 14, fontSize: 15, color: '#2D1A0D' },

  // Estilo para la caja de Punto de Recojo
  pickupBox: { backgroundColor: '#E8E0D5', padding: 15, borderRadius: 12, marginTop: 15 },
  pickupTitle: { fontSize: 15, color: '#2D1A0D', marginBottom: 6 },
  pickupText: { fontSize: 13, color: '#5C4A3D', marginBottom: 4 },

  radioCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', borderWidth: 1.5, borderColor: '#E8E0D5', borderRadius: 12, padding: 15, marginBottom: 15 },
  radioCardActive: { backgroundColor: '#F5EFE9', borderColor: '#8A4C27' },
  radioOuter: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: '#A89F96', alignItems: 'center', justifyContent: 'center', marginRight: 15 },
  radioOuterActive: { borderColor: '#8A4C27' },
  radioInner: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#8A4C27' },
  radioText: { fontSize: 15, fontWeight: 'bold', color: '#2D1A0D' },

  footerSummary: { backgroundColor: '#FFFFFF', padding: 20, borderTopWidth: 1, borderTopColor: '#E8E0D5' },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  summaryLabel: { fontSize: 14, color: '#5C4A3D' },
  summaryValue: { fontSize: 14, color: '#2D1A0D', fontWeight: '500' },
  summaryDivider: { height: 1, backgroundColor: '#E8E0D5', marginVertical: 10 },
  totalLabel: { fontSize: 18, fontWeight: 'bold', color: '#2D1A0D' },
  totalValue: { fontSize: 18, fontWeight: 'bold', color: '#D66827' },
  confirmButton: { backgroundColor: '#D66827', paddingVertical: 16, borderRadius: 14, alignItems: 'center', marginTop: 15 },
  confirmButtonText: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold' },

  bottomNav: { flexDirection: 'row', backgroundColor: '#FFFFFF', paddingVertical: 10, paddingHorizontal: 15, justifyContent: 'space-between', alignItems: 'center', borderTopWidth: 2, borderTopColor: '#8A4C27' },
  navItem: { alignItems: 'center', justifyContent: 'center', paddingVertical: 8, paddingHorizontal: 12 },
  navItemActive: { alignItems: 'center', justifyContent: 'center', backgroundColor: '#8A4C27', paddingVertical: 8, paddingHorizontal: 20, borderRadius: 16 },
  navText: { fontSize: 12, color: '#6D3C1F', marginTop: 4 },
  navTextActive: { fontSize: 12, color: '#FFFFFF', marginTop: 4, fontWeight: 'bold' },
});