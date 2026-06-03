import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';

export default function PerfilCajaScreen() {
  
  // Componente reutilizable para cada fila de información
  const InfoRow = ({ icon, title, value, isLast = false }: { icon: any, title: string, value: string, isLast?: boolean }) => (
    <View style={[styles.infoRow, isLast && styles.lastInfoRow]}>
      <View style={styles.iconCircle}>
        <Feather name={icon} size={18} color="#8A4C27" />
      </View>
      <View style={styles.infoTextContainer}>
        <Text style={styles.infoTitle}>{title}</Text>
        <Text style={styles.infoValue}>{value}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      
      {/* SECCIÓN 1: Cabecera con Avatar (Fondo Café) */}
      <View style={styles.header}>
        <View style={{ height: 40 }} /> 
        
        <View style={styles.avatarContainer}>
          <Feather name="user" size={40} color="#8A4C27" />
        </View>
        <Text style={styles.userName}>María Silva</Text>
        <View style={styles.roleBadge}>
          <Text style={styles.roleText}>Cajero</Text>
        </View>
      </View>

      {/* SECCIÓN 2: Contenido Principal */}
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* Tarjeta de Información Personal */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Información Personal</Text>
          
          <InfoRow 
            icon="mail" 
            title="Email" 
            value="maria@rinconandino.com" 
          />
          <InfoRow 
            icon="phone" 
            title="Teléfono" 
            value="+51 987 654 324" 
            isLast={true} 
          />
        </View>

        {/* Tarjeta de Configuración */}
        <TouchableOpacity style={styles.configCard} activeOpacity={0.7}>
          <View style={styles.configLeft}>
            <Feather name="settings" size={20} color="#8A4C27" />
            <Text style={styles.configText}>Configuración</Text>
          </View>
          <Feather name="chevron-right" size={20} color="#8A4C27" />
        </TouchableOpacity>

        {/* Botón de Cerrar Sesión (Estilo contorno) */}
        <TouchableOpacity 
          style={styles.logoutButton} 
          activeOpacity={0.7}
          onPress={() => router.push('/perfiles' as any)}
        >
          <Feather name="log-out" size={20} color="#8A4C27" />
          <Text style={styles.logoutButtonText}>Cerrar Sesión</Text>
        </TouchableOpacity>

      </ScrollView>

      {/* SECCIÓN 3: Barra de Navegación Inferior (Caja) */}
      <View style={styles.bottomNav}>
        
        <TouchableOpacity style={styles.navItem} onPress={() => router.push('/pedidos_caja' as any)}>
          <Feather name="clipboard" size={24} color="#5C4A3D" />
          <Text style={styles.navText}>Pedidos</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem} onPress={() => router.push('/historial_caja' as any)}>
          <Feather name="package" size={24} color="#5C4A3D" />
          <Text style={styles.navText}>Historial</Text>
        </TouchableOpacity>

        {/* Tab Activo: Perfil */}
        <TouchableOpacity style={styles.navItemActive}>
          <Feather name="user" size={24} color="#FFFFFF" />
          <Text style={styles.navTextActive}>Perfil</Text>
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
  
  header: {
    backgroundColor: '#8A4C27',
    alignItems: 'center',
    paddingBottom: 30,
  },
  avatarContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 5,
  },
  userName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  roleBadge: {
    backgroundColor: '#A26540', // Color diferenciado sutilmente para el cajero
    paddingVertical: 4,
    paddingHorizontal: 16,
    borderRadius: 12,
  },
  roleText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },

  scrollContent: {
    padding: 20,
    paddingTop: 25,
    paddingBottom: 40,
  },
  
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#E8E0D5',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2D1A0D',
    marginBottom: 20,
  },
  
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  lastInfoRow: {
    marginBottom: 0,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F5EFE9',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  infoTextContainer: {
    flex: 1,
  },
  infoTitle: {
    fontSize: 12,
    color: '#8A7A6D',
    marginBottom: 2,
  },
  infoValue: {
    fontSize: 15,
    color: '#2D1A0D',
    fontWeight: '500',
  },

  configCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#E8E0D5',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  configLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  configText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#2D1A0D',
    marginLeft: 15,
  },

  // Botón de Cerrar Sesión (Estilo contorno)
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF', 
    borderWidth: 1.5,
    borderColor: '#8A4C27', 
    borderRadius: 14,
    paddingVertical: 16,
    marginTop: 10,
  },
  logoutButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#8A4C27',
    marginLeft: 10,
  },

  // Navegación Inferior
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