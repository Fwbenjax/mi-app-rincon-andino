import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  ScrollView, 
  TextInput, 
  Image,
  Modal
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons, Feather } from '@expo/vector-icons';
import { router } from 'expo-router';

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  popular?: boolean;
}

export default function MenuDeliveryScreen() {
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState<Record<string, number>>({});
  const [isCartModalVisible, setIsCartModalVisible] = useState(false); // Estado para el modal

  const categories = ['Todos', 'Entradas', 'Platos Principales', 'Bebidas', 'Postres'];

  const products: Product[] = [
    { id: '7', name: 'Papa a la Huancaína', description: 'Papas en rodajas bañadas en crema de ají', price: 15, category: 'Entradas', image: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?q=80&w=500&auto=format&fit=crop' },
    { id: '8', name: 'Tequeños de Queso', description: 'Masa crujiente rellena de queso andino', price: 12, category: 'Entradas', image: 'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?q=80&w=500&auto=format&fit=crop' },
    { id: '1', name: 'Ceviche de Pescado', description: 'Pescado fresco marinado con limón y ají', price: 35, category: 'Platos Principales', popular: true, image: 'https://images.unsplash.com/photo-1536392706976-e486e2ba97af?q=80&w=500&auto=format&fit=crop' },
    { id: '2', name: 'Lomo Saltado', description: 'Carne de res salteada con vegetales', price: 42, category: 'Platos Principales', popular: true, image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=500&auto=format&fit=crop' },
    { id: '3', name: 'Ají de Gallina', description: 'Pollo deshilachado en crema de ají amarillo', price: 28, category: 'Platos Principales', image: 'https://images.unsplash.com/photo-1628294895950-9805252327bc?q=80&w=500&auto=format&fit=crop' },
    { id: '4', name: 'Chicha Morada', description: 'Bebida tradicional de maíz morado', price: 8, category: 'Bebidas', image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=500&auto=format&fit=crop' },
    { id: '5', name: 'Inca Kola', description: 'La bebida dorada del Perú', price: 6, category: 'Bebidas', image: 'https://images.unsplash.com/photo-1581006852262-e4307cf6283a?q=80&w=500&auto=format&fit=crop' },
    { id: '9', name: 'Picarones', description: 'Aros de masa bañados en miel de higo', price: 10, category: 'Postres', image: 'https://images.unsplash.com/photo-1605297864024-8b6b00869db1?q=80&w=500&auto=format&fit=crop' },
  ];

  const addToCart = (id: string) => {
    setCart(prev => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  };

  const removeFromCart = (id: string) => {
    setCart(prev => {
      const newCart = { ...prev };
      if (newCart[id] > 1) {
        newCart[id] -= 1;
      } else {
        delete newCart[id];
      }
      // Si el carrito se vacía, cerramos el modal
      if (Object.keys(newCart).length === 0) setIsCartModalVisible(false);
      return newCart;
    });
  };

  const totalItems = Object.values(cart).reduce((sum, qty) => sum + qty, 0);
  const totalPrice = Object.entries(cart).reduce((sum, [id, qty]) => {
    const product = products.find(p => p.id === id);
    return sum + (product ? product.price * qty : 0);
  }, 0);

  const filteredProducts = products.filter(product => {
    const matchesCategory = activeCategory === 'Todos' || product.category === activeCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Obtener los productos que están en el carrito para mostrarlos en el modal
  const cartItems = Object.entries(cart).map(([id, qty]) => {
    return { product: products.find(p => p.id === id)!, qty };
  });

  return (
    <SafeAreaView style={styles.container}>
      
      {/* Cabecera y Buscador */}
      <View style={styles.headerBackground}>
        <View style={styles.headerTop}>
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <MaterialIcons name="chevron-left" size={32} color="#FFFFFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Menú Delivery</Text>
          <View style={styles.spacer} />
        </View>

        <View style={styles.searchContainer}>
          <Feather name="search" size={20} color="#E8E0D5" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar platillos..."
            placeholderTextColor="#E8E0D5"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      {/* Categorías */}
      <View style={styles.categoriesWrapper}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoriesContainer}>
          {categories.map((category, index) => {
            const isActive = activeCategory === category;
            return (
              <TouchableOpacity
                key={index}
                style={[styles.categoryBadge, isActive && styles.categoryBadgeActive]}
                onPress={() => setActiveCategory(category)}
              >
                <Text style={[styles.categoryText, isActive && styles.categoryTextActive]}>{category}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Lista de Productos */}
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={[styles.productList, { paddingBottom: totalItems > 0 ? 120 : 20 }]}>
        {filteredProducts.map((product) => {
          const qty = cart[product.id] || 0;
          return (
            <View key={product.id} style={styles.productCard}>
              <View style={styles.imageContainer}>
                <Image source={{ uri: product.image }} style={styles.productImage} />
                {product.popular ? <View style={styles.popularBadge}><Text style={styles.popularText}>Popular</Text></View> : null}
              </View>

              <View style={styles.productInfo}>
                <Text style={styles.productName}>{product.name}</Text>
                <Text style={styles.productDescription} numberOfLines={2}>{product.description}</Text>
                <View style={styles.productFooter}>
                  <Text style={styles.productPrice}>S/ {product.price}</Text>
                  
                  {qty === 0 ? (
                    <TouchableOpacity style={styles.addButton} onPress={() => addToCart(product.id)}>
                      <Feather name="plus" size={16} color="#FFFFFF" />
                      <Text style={styles.addButtonText}>Agregar</Text>
                    </TouchableOpacity>
                  ) : (
                    <View style={styles.qtyContainer}>
                      <TouchableOpacity style={styles.qtyButton} onPress={() => removeFromCart(product.id)}>
                        <Feather name="minus" size={16} color="#FFFFFF" />
                      </TouchableOpacity>
                      <Text style={styles.qtyText}>{qty.toString()}</Text>
                      <TouchableOpacity style={styles.qtyButton} onPress={() => addToCart(product.id)}>
                        <Feather name="plus" size={16} color="#FFFFFF" />
                      </TouchableOpacity>
                    </View>
                  )}
                </View>
              </View>
            </View>
          );
        })}
      </ScrollView>

      {/* Botón flotante del carrito (Abre el Modal) */}
      {totalItems > 0 ? (
        <TouchableOpacity 
          style={styles.cartFloatingButton}
          activeOpacity={0.9}
          onPress={() => setIsCartModalVisible(true)} // Abre el modal
        >
          <View style={styles.cartFloatingLeft}>
            <View style={styles.cartItemsBadge}>
              <Text style={styles.cartItemsBadgeText}>{totalItems.toString()}</Text>
            </View>
            <Text style={styles.cartFloatingText}>Ver carrito</Text>
          </View>
          <Text style={styles.cartFloatingTotal}>S/ {totalPrice.toFixed(2)}</Text>
        </TouchableOpacity>
      ) : null}

      {/* --- MODAL DEL CARRITO --- */}
      <Modal visible={isCartModalVisible} animationType="slide" transparent={true} onRequestClose={() => setIsCartModalVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Tu Pedido</Text>
              <TouchableOpacity onPress={() => setIsCartModalVisible(false)} style={styles.closeModalButton}>
                <Feather name="x" size={24} color="#2D1A0D" />
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} style={styles.modalScroll}>
              {cartItems.map(({ product, qty }) => (
                <View key={product.id} style={styles.modalCartItem}>
                  <Text style={styles.modalItemQty}>{qty}x</Text>
                  <View style={styles.modalItemDetails}>
                    <Text style={styles.modalItemName}>{product.name}</Text>
                    <Text style={styles.modalItemPrice}>S/ {(product.price * qty).toFixed(2)}</Text>
                  </View>
                  <View style={styles.qtyContainer}>
                    <TouchableOpacity style={styles.qtyButton} onPress={() => removeFromCart(product.id)}>
                      <Feather name="minus" size={14} color="#FFFFFF" />
                    </TouchableOpacity>
                    <Text style={styles.qtyText}>{qty}</Text>
                    <TouchableOpacity style={styles.qtyButton} onPress={() => addToCart(product.id)}>
                      <Feather name="plus" size={14} color="#FFFFFF" />
                    </TouchableOpacity>
                  </View>
                </View>
              ))}
            </ScrollView>

            <View style={styles.modalFooter}>
              <View style={styles.modalTotalRow}>
                <Text style={styles.modalTotalLabel}>Total:</Text>
                <Text style={styles.modalTotalPrice}>S/ {totalPrice.toFixed(2)}</Text>
              </View>
              <TouchableOpacity 
                style={styles.checkoutButton}
                onPress={() => {
                  setIsCartModalVisible(false);
                  router.push('/checkout' as any); // Navega a la nueva pantalla
                }}
              >
                <Text style={styles.checkoutButtonText}>Ir a Checkout</Text>
              </TouchableOpacity>
            </View>

          </View>
        </View>
      </Modal>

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
  headerBackground: { backgroundColor: '#8A4C27', paddingHorizontal: 20, paddingTop: 10, paddingBottom: 20 },
  headerTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 },
  backButton: { padding: 4, marginLeft: -10 },
  headerTitle: { color: '#FFFFFF', fontSize: 20, fontWeight: 'bold' },
  spacer: { width: 32 },
  searchContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#A26540', borderRadius: 12, paddingHorizontal: 15, height: 48, borderWidth: 1, borderColor: '#B87A54' },
  searchIcon: { marginRight: 10 },
  searchInput: { flex: 1, color: '#FFFFFF', fontSize: 15 },
  categoriesWrapper: { backgroundColor: '#FAF7F2', paddingVertical: 15 },
  categoriesContainer: { paddingHorizontal: 20, gap: 10 },
  categoryBadge: { backgroundColor: '#FFFFFF', paddingVertical: 8, paddingHorizontal: 16, borderRadius: 20, borderWidth: 1, borderColor: '#E8E0D5' },
  categoryBadgeActive: { backgroundColor: '#8A4C27', borderColor: '#8A4C27' },
  categoryText: { color: '#5C4A3D', fontSize: 14, fontWeight: 'bold' },
  categoryTextActive: { color: '#FFFFFF' },
  productList: { paddingHorizontal: 20 },
  productCard: { flexDirection: 'row', backgroundColor: '#FFFFFF', borderRadius: 16, padding: 12, marginBottom: 16, borderWidth: 1, borderColor: '#E8E0D5', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
  imageContainer: { position: 'relative', marginRight: 12 },
  productImage: { width: 90, height: 90, borderRadius: 12, backgroundColor: '#E8E0D5' },
  popularBadge: { position: 'absolute', top: -6, left: -6, backgroundColor: '#D66827', paddingVertical: 4, paddingHorizontal: 8, borderRadius: 8 },
  popularText: { color: '#FFFFFF', fontSize: 10, fontWeight: 'bold' },
  productInfo: { flex: 1, justifyContent: 'space-between' },
  productName: { fontSize: 16, fontWeight: 'bold', color: '#2D1A0D', marginBottom: 4 },
  productDescription: { fontSize: 12, color: '#8A7A6D', marginBottom: 8 },
  productFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  productPrice: { fontSize: 16, fontWeight: 'bold', color: '#8A4C27' },
  addButton: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#8A4C27', paddingVertical: 6, paddingHorizontal: 12, borderRadius: 8 },
  addButtonText: { color: '#FFFFFF', fontSize: 13, fontWeight: 'bold', marginLeft: 4 },
  qtyContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FAF7F2', borderRadius: 8, borderWidth: 1, borderColor: '#E8E0D5' },
  qtyButton: { backgroundColor: '#8A4C27', padding: 6, borderRadius: 6 },
  qtyText: { width: 24, textAlign: 'center', fontSize: 14, fontWeight: 'bold', color: '#2D1A0D' },
  
  cartFloatingButton: { position: 'absolute', bottom: 150, left: 20, right: 20, backgroundColor: '#D66827', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 14, paddingHorizontal: 20, borderRadius: 14, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 5, elevation: 6, zIndex: 10 },
  cartFloatingLeft: { flexDirection: 'row', alignItems: 'center' },
  cartItemsBadge: { backgroundColor: '#FFFFFF', width: 24, height: 24, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginRight: 10 },
  cartItemsBadgeText: { color: '#D66827', fontSize: 14, fontWeight: 'bold' },
  cartFloatingText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  cartFloatingTotal: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold' },

  // --- Estilos del Modal del Carrito ---
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: '#FAF7F2', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 20, maxHeight: '80%' },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  modalTitle: { fontSize: 20, fontWeight: 'bold', color: '#2D1A0D' },
  closeModalButton: { padding: 5, backgroundColor: '#E8E0D5', borderRadius: 15 },
  modalScroll: { marginBottom: 20 },
  modalCartItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', padding: 15, borderRadius: 12, marginBottom: 10, borderWidth: 1, borderColor: '#E8E0D5' },
  modalItemQty: { fontSize: 16, fontWeight: 'bold', color: '#8A4C27', marginRight: 15, width: 25 },
  modalItemDetails: { flex: 1 },
  modalItemName: { fontSize: 15, fontWeight: 'bold', color: '#2D1A0D', marginBottom: 4 },
  modalItemPrice: { fontSize: 14, color: '#5C4A3D' },
  modalFooter: { borderTopWidth: 1, borderTopColor: '#E8E0D5', paddingTop: 20 },
  modalTotalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  modalTotalLabel: { fontSize: 18, fontWeight: 'bold', color: '#2D1A0D' },
  modalTotalPrice: { fontSize: 22, fontWeight: 'bold', color: '#8A4C27' },
  checkoutButton: { backgroundColor: '#D66827', paddingVertical: 16, borderRadius: 14, alignItems: 'center' },
  checkoutButtonText: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold' },

  bottomNav: { flexDirection: 'row', backgroundColor: '#FFFFFF', paddingVertical: 10, paddingHorizontal: 15, justifyContent: 'space-between', alignItems: 'center', borderTopWidth: 2, borderTopColor: '#8A4C27' },
  navItem: { alignItems: 'center', justifyContent: 'center', paddingVertical: 8, paddingHorizontal: 12 },
  navItemActive: { alignItems: 'center', justifyContent: 'center', backgroundColor: '#8A4C27', paddingVertical: 8, paddingHorizontal: 20, borderRadius: 16 },
  navText: { fontSize: 12, color: '#6D3C1F', marginTop: 4 },
  navTextActive: { fontSize: 12, color: '#FFFFFF', marginTop: 4, fontWeight: 'bold' },
});