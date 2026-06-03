import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';

interface User {
  id: string;
  initials: string;
  name: string;
  role: string;
  active: boolean;
  phone: string;
  extra: string;
}

export default function UsuariosAdminScreen() {
  const [searchQuery, setSearchQuery] = useState('');

  // 1. Usamos useState para que la lista de usuarios sea interactiva
  const [users, setUsers] = useState<User[]>([
    { id: '1', initials: 'CM', name: 'Carlos Mendoza', role: 'Repartidor', active: false, phone: '+51 987 654 321', extra: '45 entregas' },
    { id: '2', initials: 'AT', name: 'Ana Torres', role: 'Repartidor', active: true, phone: '+51 987 654 322', extra: '38 entregas' },
    { id: '3', initials: 'LR', name: 'Luis Ramírez', role: 'Repartidor', active: false, phone: '+51 987 654 323', extra: '12 entregas' },
    { id: '4', initials: 'MS', name: 'María Silva', role: 'Cajero', active: true, phone: '+51 987 654 324', extra: '' },
    { id: '5', initials: 'PC', name: 'Pedro Castro', role: 'Cajero', active: true, phone: '+51 987 654 325', extra: '' },
    { id: '6', initials: 'RF', name: 'Rosa Flores', role: 'Repartidor', active: true, phone: '+51 987 654 326', extra: '52 entregas' },
  ]);

  // 2. Función para cambiar el estado (Activo/Inactivo)
  const toggleUserStatus = (userId: string) => {
    setUsers(prevUsers => 
      prevUsers.map(user => 
        user.id === userId ? { ...user, active: !user.active } : user
      )
    );
  };

  // 3. Lógica del buscador
  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    user.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // 4. Contadores dinámicos para la cabecera
  const activeRepartidores = users.filter(u => u.role === 'Repartidor' && u.active).length;
  const activeCajeros = users.filter(u => u.role === 'Cajero' && u.active).length;

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      
      {/* Cabecera */}
      <View style={styles.header}>
        <View style={{ height: 40 }} />
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.headerTitle}>Gestión de Usuarios</Text>
            <Text style={styles.headerSubtitle}>Administrar personal</Text>
          </View>
          <TouchableOpacity style={styles.headerIconContainer}>
            <Feather name="user-plus" size={24} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        {/* Tarjetas de Resumen Dinámicas */}
        <View style={styles.summaryCards}>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryNumber}>{activeRepartidores}</Text>
            <Text style={styles.summaryText}>Repartidores Activos</Text>
          </View>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryNumber}>{activeCajeros}</Text>
            <Text style={styles.summaryText}>Cajeros Activos</Text>
          </View>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* Buscador Conectado */}
        <View style={styles.searchContainer}>
          <Feather name="search" size={20} color="#8A7A6D" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar por nombre o rol..."
            placeholderTextColor="#8A7A6D"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* Lista de Usuarios Filtrada */}
        {filteredUsers.map((user) => (
          <View key={user.id} style={styles.userCard}>
            
            <View style={styles.userCardTop}>
              <View style={[styles.avatar, !user.active && styles.avatarInactive]}>
                <Text style={styles.avatarText}>{user.initials}</Text>
              </View>
              
              <View style={styles.userInfo}>
                <View style={styles.nameRow}>
                  <Text style={styles.userName}>{user.name}</Text>
                  {user.active ? (
                    <Feather name="check-circle" size={16} color="#16A34A" style={styles.statusIcon} />
                  ) : (
                    <Feather name="x-circle" size={16} color="#8A7A6D" style={styles.statusIcon} />
                  )}
                </View>
                <Text style={styles.userRole}>{user.role}</Text>
              </View>
              
              <TouchableOpacity style={styles.optionsButton}>
                <Feather name="more-vertical" size={20} color="#5C4A3D" />
              </TouchableOpacity>
            </View>

            <View style={styles.userDetailRow}>
              <Text style={styles.userDetailText}>{user.phone}</Text>
              {user.extra ? <Text style={styles.userDetailText}>{user.extra}</Text> : null}
            </View>

            <View style={styles.divider} />

            <View style={styles.actionButtons}>
              {/* Botón dinámico que cambia de color y función */}
              {user.active ? (
                <TouchableOpacity 
                  style={styles.btnDeactivate}
                  onPress={() => toggleUserStatus(user.id)}
                  activeOpacity={0.7}
                >
                  <Text style={styles.btnDeactivateText}>Desactivar</Text>
                </TouchableOpacity>
              ) : (
                <TouchableOpacity 
                  style={styles.btnActivate}
                  onPress={() => toggleUserStatus(user.id)}
                  activeOpacity={0.7}
                >
                  <Text style={styles.btnActivateText}>Activar</Text>
                </TouchableOpacity>
              )}
              
              <TouchableOpacity style={styles.btnEdit} activeOpacity={0.7}>
                <Text style={styles.btnEditText}>Editar</Text>
              </TouchableOpacity>
            </View>

          </View>
        ))}

        {/* Mensaje por si el buscador no encuentra nada */}
        {filteredUsers.length === 0 && (
          <View style={{ alignItems: 'center', marginTop: 30 }}>
            <Text style={{ color: '#8A7A6D', fontSize: 16 }}>No se encontraron usuarios.</Text>
          </View>
        )}

      </ScrollView>

      {/* Navegación Inferior */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem} onPress={() => router.push('/panel_admin' as any)}>
          <Feather name="trending-up" size={24} color="#5C4A3D" />
          <Text style={styles.navText}>Panel</Text>
        </TouchableOpacity>

        {/* Tab Activo */}
        <TouchableOpacity style={styles.navItemActive}>
          <Feather name="users" size={24} color="#FFFFFF" />
          <Text style={styles.navTextActive}>Usuarios</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem} onPress={() => router.push('/inventario_admin' as any)}>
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
  container: { flex: 1, backgroundColor: '#FAF7F2' },
  header: { backgroundColor: '#8A4C27', paddingHorizontal: 20, paddingBottom: 20 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  headerTitle: { fontSize: 26, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 4 },
  headerSubtitle: { fontSize: 14, color: '#E8E0D5' },
  headerIconContainer: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#A26540', justifyContent: 'center', alignItems: 'center' },
  summaryCards: { flexDirection: 'row', gap: 15 },
  summaryCard: { flex: 1, backgroundColor: '#A26540', padding: 15, borderRadius: 12 },
  summaryNumber: { fontSize: 22, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 4 },
  summaryText: { fontSize: 13, color: '#E8E0D5' },
  scrollContent: { padding: 20, paddingBottom: 40 },
  searchContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', borderRadius: 12, paddingHorizontal: 15, height: 50, borderWidth: 1, borderColor: '#E8E0D5', marginBottom: 20 },
  searchIcon: { marginRight: 10 },
  searchInput: { flex: 1, fontSize: 15, color: '#2D1A0D' },
  
  userCard: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 15, marginBottom: 15, borderWidth: 1, borderColor: '#E8E0D5', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
  userCardTop: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
  avatar: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#D66827', justifyContent: 'center', alignItems: 'center', marginRight: 15 },
  avatarInactive: { backgroundColor: '#A89F96' }, // Color gris para inactivos
  avatarText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  userInfo: { flex: 1 },
  nameRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  userName: { fontSize: 16, fontWeight: 'bold', color: '#2D1A0D' },
  statusIcon: { marginLeft: 6 },
  userRole: { fontSize: 13, color: '#5C4A3D' },
  optionsButton: { padding: 5 },
  userDetailRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 },
  userDetailText: { fontSize: 13, color: '#5C4A3D' },
  divider: { height: 1, backgroundColor: '#F5EFE9', marginBottom: 15 },
  
  actionButtons: { flexDirection: 'row', gap: 10 },
  btnDeactivate: { flex: 2, backgroundColor: '#FEE2E2', paddingVertical: 12, borderRadius: 10, alignItems: 'center' },
  btnDeactivateText: { color: '#DC2626', fontWeight: 'bold', fontSize: 14 },
  btnActivate: { flex: 2, backgroundColor: '#DCFCE7', paddingVertical: 12, borderRadius: 10, alignItems: 'center' },
  btnActivateText: { color: '#16A34A', fontWeight: 'bold', fontSize: 14 },
  btnEdit: { flex: 1, backgroundColor: '#E8E0D5', paddingVertical: 12, borderRadius: 10, alignItems: 'center' },
  btnEditText: { color: '#2D1A0D', fontWeight: 'bold', fontSize: 14 },

  bottomNav: { flexDirection: 'row', backgroundColor: '#FFFFFF', paddingVertical: 10, paddingHorizontal: 15, justifyContent: 'space-between', alignItems: 'center', borderTopWidth: 1, borderColor: '#E0E0E0' },
  navItem: { alignItems: 'center', justifyContent: 'center', paddingVertical: 8, paddingHorizontal: 12 },
  navItemActive: { alignItems: 'center', justifyContent: 'center', backgroundColor: '#8A4C27', paddingVertical: 8, paddingHorizontal: 20, borderRadius: 16 },
  navText: { fontSize: 12, color: '#6D3C1F', marginTop: 4 },
  navTextActive: { fontSize: 12, color: '#FFFFFF', marginTop: 4, fontWeight: 'bold' },
});