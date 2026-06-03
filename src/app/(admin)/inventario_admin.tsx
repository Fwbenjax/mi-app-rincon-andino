import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';

// Interfaz para tipar correctamente nuestro inventario
interface InventoryItem {
  id: string;
  name: string;
  category: string;
  current: number;
  min: number;
  max: number; // Agregamos un máximo para saber hasta dónde reabastecer
  unit: string;
  price: number;
}

export default function InventarioAdminScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('Todos');

  const categories = ['Todos', 'Proteínas', 'Vegetales', 'Condimentos', 'Granos'];

  // Convertimos el inventario en un estado para poder modificarlo
  const [inventory, setInventory] = useState<InventoryItem[]>([
    { id: '1', name: 'Pescado Fresco', category: 'Proteínas', current: 15, min: 10, max: 30, unit: 'kg', price: 25 },
    { id: '2', name: 'Papa Amarilla', category: 'Vegetales', current: 8, min: 15, max: 40, unit: 'kg', price: 3.5 },
    { id: '3', name: 'Limón', category: 'Vegetales', current: 18, min: 10, max: 30, unit: 'kg', price: 2.5 },
    { id: '4', name: 'Maíz Morado', category: 'Granos', current: 4, min: 8, max: 20, unit: 'kg', price: 5 },
    { id: '5', name: 'Pollo', category: 'Proteínas', current: 30, min: 15, max: 50, unit: 'kg', price: 15 },
    { id: '6', name: 'Cilantro', category: 'Vegetales', current: 6, min: 5, max: 15, unit: 'kg', price: 1.5 },
  ]);

  // Función para reabastecer al máximo
  const handleRestock = (id: string) => {
    setInventory(prevInventory => 
      prevInventory.map(item => 
        item.id === id ? { ...item, current: item.max } : item
      )
    );
  };

  // Filtrado de productos (Buscador + Categorías)
  const filteredInventory = inventory.filter(item => {
    const matchesCategory = activeCategory === 'Todos' || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Cálculos dinámicos para las tarjetas de resumen
  const totalProducts = inventory.length;
  const lowStockCount = inventory.filter(item => item.current < item.min).length;
  const totalValue = inventory.reduce((sum, item) => sum + (item.current * item.price), 0);

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      
      {/* Cabecera */}
      <View style={styles.header}>
        <View style={{ height: 40 }} />
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.headerTitle}>Inventario</Text>
            <Text style={styles.headerSubtitle}>Control de productos</Text>
          </View>
          <TouchableOpacity style={styles.headerIconContainer}>
            <Feather name="plus" size={24} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        {/* Tarjetas de Resumen Dinámicas */}
        <View style={styles.summaryCards}>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryNumber}>{totalProducts}</Text>
            <Text style={styles.summaryText}>Productos</Text>
          </View>
          <View style={styles.summaryCard}>
            <Text style={[styles.summaryNumber, lowStockCount > 0 && { color: '#FCA5A5' }]}>
              {lowStockCount}
            </Text>
            <Text style={styles.summaryText}>Bajo Stock</Text>
          </View>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryNumber}>S/ {totalValue.toFixed(0)}</Text>
            <Text style={styles.summaryText}>Valor Total</Text>
          </View>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* Buscador Funcional */}
        <View style={styles.searchContainer}>
          <Feather name="search" size={20} color="#8A7A6D" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar productos..."
            placeholderTextColor="#8A7A6D"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* Categorías Funcionales */}
        <View style={styles.categoriesWrapper}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoriesContainer}>
            {categories.map((category, index) => {
              const isActive = activeCategory === category;
              return (
                <TouchableOpacity
                  key={index}
                  style={[styles.categoryBadge, isActive && styles.categoryBadgeActive]}
                  onPress={() => setActiveCategory(category)}
                  activeOpacity={0.7}
                >
                  <Text style={[styles.categoryText, isActive && styles.categoryTextActive]}>{category}</Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {/* Lista de Inventario Filtrada */}
        {filteredInventory.map((item) => {
          const isLowStock = item.current < item.min;
          const itemValue = item.current * item.price;
          // Calculamos el porcentaje de la barra (máximo 100%)
          const progressPercentage = Math.min((item.current / item.max) * 100, 100);
          
          return (
            <View key={item.id} style={styles.productCard}>
              
              <View style={styles.productHeader}>
                <View>
                  <View style={styles.nameRow}>
                    <Text style={styles.productName}>{item.name}</Text>
                    {isLowStock && <Feather name="alert-circle" size={16} color="#DC2626" style={styles.alertIcon} />}
                  </View>
                  <Text style={styles.productCategory}>{item.category}</Text>
                </View>
                <View style={styles.stockInfo}>
                  <Text style={styles.currentStock}>{item.current} {item.unit}</Text>
                  <Text style={styles.minStock}>Min: {item.min}</Text>
                </View>
              </View>

              {/* Barra de Progreso Dinámica */}
              <View style={styles.progressBarBg}>
                <View style={[
                  styles.progressBarFill, 
                  { width: `${progressPercentage}%`, backgroundColor: isLowStock ? '#DC2626' : '#16A34A' }
                ]} />
              </View>

              <View style={styles.productFooter}>
                <Text style={styles.productPrice}>Precio: S/ {item.price}/{item.unit}</Text>
                <Text style={styles.productValue}>Valor: S/ {itemValue.toFixed(2)}</Text>
              </View>

              {/* Botón Reabastecer Funcional */}
              {isLowStock && (
                <TouchableOpacity 
                  style={styles.btnRestock} 
                  activeOpacity={0.8}
                  onPress={() => handleRestock(item.id)}
                >
                  <Text style={styles.btnRestockText}>Reabastecer</Text>
                </TouchableOpacity>
              )}

            </View>
          );
        })}

        {/* Mensaje de estado vacío si la búsqueda no arroja resultados */}
        {filteredInventory.length === 0 && (
          <View style={{ alignItems: 'center', marginTop: 30 }}>
            <Text style={{ color: '#8A7A6D', fontSize: 16 }}>No se encontraron productos.</Text>
          </View>
        )}

      </ScrollView>

      {/* Navegación Inferior */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem} onPress={() => router.push('/panel_admin' as any)}>
          <Feather name="trending-up" size={24} color="#5C4A3D" />
          <Text style={styles.navText}>Panel</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem} onPress={() => router.push('/usuarios_admin' as any)}>
          <Feather name="users" size={24} color="#5C4A3D" />
          <Text style={styles.navText}>Usuarios</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItemActive}>
          <Feather name="package" size={24} color="#FFFFFF" />
          <Text style={styles.navTextActive}>Inventario</Text>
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
  summaryCards: { flexDirection: 'row', gap: 10 },
  summaryCard: { flex: 1, backgroundColor: '#A26540', padding: 12, borderRadius: 12 },
  summaryNumber: { fontSize: 20, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 4 },
  summaryText: { fontSize: 12, color: '#E8E0D5' },
  scrollContent: { padding: 20, paddingBottom: 40 },
  searchContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', borderRadius: 12, paddingHorizontal: 15, height: 50, borderWidth: 1, borderColor: '#E8E0D5', marginBottom: 15 },
  searchIcon: { marginRight: 10 },
  searchInput: { flex: 1, fontSize: 15, color: '#2D1A0D' },
  categoriesWrapper: { marginBottom: 20 },
  categoriesContainer: { gap: 10 },
  categoryBadge: { backgroundColor: '#FFFFFF', paddingVertical: 8, paddingHorizontal: 16, borderRadius: 20, borderWidth: 1, borderColor: '#E8E0D5' },
  categoryBadgeActive: { backgroundColor: '#8A4C27', borderColor: '#8A4C27' },
  categoryText: { color: '#5C4A3D', fontSize: 14, fontWeight: 'bold' },
  categoryTextActive: { color: '#FFFFFF' },

  productCard: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 15, marginBottom: 15, borderWidth: 1, borderColor: '#E8E0D5', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
  productHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 },
  nameRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  productName: { fontSize: 16, fontWeight: 'bold', color: '#2D1A0D' },
  alertIcon: { marginLeft: 6 },
  productCategory: { fontSize: 13, color: '#5C4A3D' },
  stockInfo: { alignItems: 'flex-end' },
  currentStock: { fontSize: 16, fontWeight: 'bold', color: '#2D1A0D', marginBottom: 2 },
  minStock: { fontSize: 12, color: '#8A7A6D' },
  
  progressBarBg: { height: 6, backgroundColor: '#E8E0D5', borderRadius: 3, marginBottom: 15, overflow: 'hidden' },
  progressBarFill: { height: '100%', borderRadius: 3 },
  
  productFooter: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 5 },
  productPrice: { fontSize: 13, color: '#5C4A3D' },
  productValue: { fontSize: 13, color: '#2D1A0D' },

  btnRestock: { backgroundColor: '#8A4C27', paddingVertical: 12, borderRadius: 10, alignItems: 'center', marginTop: 15 },
  btnRestockText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 14 },

  bottomNav: { flexDirection: 'row', backgroundColor: '#FFFFFF', paddingVertical: 10, paddingHorizontal: 15, justifyContent: 'space-between', alignItems: 'center', borderTopWidth: 1, borderColor: '#E0E0E0' },
  navItem: { alignItems: 'center', justifyContent: 'center', paddingVertical: 8, paddingHorizontal: 12 },
  navItemActive: { alignItems: 'center', justifyContent: 'center', backgroundColor: '#8A4C27', paddingVertical: 8, paddingHorizontal: 20, borderRadius: 16 },
  navText: { fontSize: 12, color: '#6D3C1F', marginTop: 4 },
  navTextActive: { fontSize: 12, color: '#FFFFFF', marginTop: 4, fontWeight: 'bold' },
});