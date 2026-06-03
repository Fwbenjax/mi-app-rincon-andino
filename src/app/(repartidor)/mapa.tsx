import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather, MaterialIcons } from '@expo/vector-icons';
import { router } from 'expo-router';

export default function MapaRepartidorScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      
      {/* 1. CABECERA (Fondo Café) */}
      <View style={styles.header}>
        <View style={{ height: 40 }} />
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.headerTitle}>Mapa de Ruta</Text>
            <Text style={styles.headerSubtitle}>Navegación en tiempo real</Text>
          </View>
          <TouchableOpacity style={styles.headerIconContainer}>
            <Feather name="navigation" size={22} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      </View>

      {/* 2. ÁREA DEL MAPA SIMULADO */}
      <View style={styles.mapArea}>
        
        {/* Marcador: Restaurante */}
        <View style={[styles.markerContainer, { top: '15%', left: '15%' }]}>
          <View style={styles.restaurantMarker}>
            <MaterialIcons name="restaurant" size={18} color="#FFFFFF" />
          </View>
          <View style={styles.markerLabel}>
            <Text style={styles.markerLabelText}>Rincón Andino</Text>
          </View>
        </View>

        {/* Marcador: Repartidor (Centro) */}
        <View style={[styles.markerContainer, { top: '45%', left: '42%' }]}>
          <View style={styles.driverMarker}>
            <MaterialIcons name="delivery-dining" size={34} color="#FFFFFF" />
          </View>
        </View>

        {/* Marcador: Cliente */}
        <View style={[styles.markerContainer, { top: '65%', left: '60%' }]}>
          <View style={styles.customerMarker}>
            <MaterialIcons name="person-pin-circle" size={30} color="#FFFFFF" />
          </View>
          <View style={styles.markerLabel}>
            <Text style={styles.markerLabelText}>Pedro Silva</Text>
          </View>
        </View>

        {/* Controles flotantes del mapa (Derecha) */}
        <View style={styles.mapControls}>
          <TouchableOpacity style={styles.mapControlBtn}>
            <Feather name="plus" size={20} color="#5C4A3D" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.mapControlBtn}>
            <Feather name="minus" size={20} color="#5C4A3D" />
          </TouchableOpacity>
          <TouchableOpacity style={[styles.mapControlBtn, { marginTop: 15 }]}>
            <Feather name="send" size={18} color="#8A4C27" />
          </TouchableOpacity>
        </View>

      </View>

      {/* 3. TARJETA DE INFORMACIÓN DE ENTREGA (Abajo) */}
      <View style={styles.infoCardWrapper}>
        <View style={styles.infoCard}>
          
          <View style={styles.cardTopRow}>
            <View>
              <Text style={styles.currentDeliveryLabel}>Entrega Actual</Text>
              <Text style={styles.customerName}>Pedro Silva</Text>
              <View style={styles.addressRow}>
                <Feather name="map-pin" size={14} color="#8A7A6D" />
                <Text style={styles.addressText}>Jr. Puno 567, Surco</Text>
              </View>
            </View>
            <View style={styles.statusBadge}>
              <Text style={styles.statusText}>En Camino</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <View style={styles.statIconCircle}>
                <Feather name="clock" size={16} color="#8A4C27" />
              </View>
              <View>
                <Text style={styles.statLabel}>Tiempo Est.</Text>
                <Text style={styles.statValue}>12 min</Text>
              </View>
            </View>

            <View style={styles.statItem}>
              <View style={styles.statIconCircle}>
                <Feather name="navigation" size={16} color="#8A4C27" />
              </View>
              <View>
                <Text style={styles.statLabel}>Distancia</Text>
                <Text style={styles.statValue}>3.2 km</Text>
              </View>
            </View>
          </View>

          <TouchableOpacity style={styles.googleMapsBtn} activeOpacity={0.8}>
            <Feather name="map" size={20} color="#FFFFFF" style={{ marginRight: 10 }} />
            <Text style={styles.googleMapsBtnText}>Abrir en Google Maps</Text>
          </TouchableOpacity>

        </View>
      </View>

      {/* 4. BARRA DE NAVEGACIÓN INFERIOR */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem} onPress={() => router.push('/entregas' as any)}>
          <Feather name="truck" size={24} color="#5C4A3D" />
          <Text style={styles.navText}>Entregas</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItemActive}>
          <Feather name="map-pin" size={24} color="#FFFFFF" />
          <Text style={styles.navTextActive}>Mapa</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem}onPress={() => router.push('/perfil_repartidor' as any)}>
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
  
  // Header
  header: { backgroundColor: '#8A4C27', paddingHorizontal: 20, paddingBottom: 25 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  headerTitle: { fontSize: 26, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 4 },
  headerSubtitle: { fontSize: 14, color: '#E8E0D5' },
  headerIconContainer: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#A26540', justifyContent: 'center', alignItems: 'center' },

  // Mapa Simulado
  mapArea: { flex: 1, backgroundColor: '#D0E8F2', position: 'relative', overflow: 'hidden' }, // Color azulado para simular mapa
  
  markerContainer: { position: 'absolute', alignItems: 'center' },
  
  restaurantMarker: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#8A4C27', justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: '#FFFFFF' },
  
  driverMarker: { width: 60, height: 60, borderRadius: 30, backgroundColor: '#D66827', justifyContent: 'center', alignItems: 'center', borderWidth: 4, borderColor: 'rgba(255,255,255,0.5)' },
  
  customerMarker: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#E15F5F', justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: '#FFFFFF' },
  
  markerLabel: { backgroundColor: '#FFFFFF', paddingVertical: 4, paddingHorizontal: 10, borderRadius: 8, marginTop: 5, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 2, elevation: 2 },
  markerLabelText: { fontSize: 11, fontWeight: 'bold', color: '#2D1A0D' },

  mapControls: { position: 'absolute', right: 20, top: 40, gap: 10 },
  mapControlBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#FFFFFF', justifyContent: 'center', alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 5, elevation: 3 },

  // Tarjeta de Info
  infoCardWrapper: { paddingHorizontal: 20, paddingBottom: 20, marginTop: -40 },
  infoCard: { backgroundColor: '#FFFFFF', borderRadius: 20, padding: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 10, elevation: 5 },
  cardTopRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 15 },
  currentDeliveryLabel: { fontSize: 12, color: '#8A7A6D', marginBottom: 4 },
  customerName: { fontSize: 18, fontWeight: 'bold', color: '#2D1A0D', marginBottom: 4 },
  addressRow: { flexDirection: 'row', alignItems: 'center' },
  addressText: { fontSize: 13, color: '#5C4A3D', marginLeft: 5 },
  statusBadge: { backgroundColor: '#FFF2E5', paddingVertical: 6, paddingHorizontal: 12, borderRadius: 12 },
  statusText: { fontSize: 12, fontWeight: 'bold', color: '#D66827' },
  
  divider: { height: 1, backgroundColor: '#F5EFE9', marginVertical: 15 },
  
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  statItem: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  statIconCircle: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#F5EFE9', justifyContent: 'center', alignItems: 'center' },
  statLabel: { fontSize: 11, color: '#8A7A6D' },
  statValue: { fontSize: 14, fontWeight: 'bold', color: '#2D1A0D' },

  googleMapsBtn: { backgroundColor: '#8A4C27', flexDirection: 'row', justifyContent: 'center', alignItems: 'center', paddingVertical: 16, borderRadius: 14 },
  googleMapsBtnText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },

  // Bottom Nav
  bottomNav: { flexDirection: 'row', backgroundColor: '#FFFFFF', paddingVertical: 10, paddingHorizontal: 15, justifyContent: 'space-between', alignItems: 'center', borderTopWidth: 1, borderColor: '#E0E0E0' },
  navItem: { alignItems: 'center', justifyContent: 'center', paddingVertical: 8, paddingHorizontal: 12 },
  navItemActive: { alignItems: 'center', justifyContent: 'center', backgroundColor: '#8A4C27', paddingVertical: 8, paddingHorizontal: 20, borderRadius: 16 },
  navText: { fontSize: 12, color: '#6D3C1F', marginTop: 4 },
  navTextActive: { fontSize: 12, color: '#FFFFFF', marginTop: 4, fontWeight: 'bold' },
});