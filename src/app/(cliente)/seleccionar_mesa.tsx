import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, DimensionValue } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { router } from 'expo-router';

interface Table {
  id: string;
  number: string;
  capacity: number;
  shape: 'circle' | 'square';
  status: 'available' | 'occupied';
  position: { top?: DimensionValue; bottom?: DimensionValue; left?: DimensionValue; right?: DimensionValue };
}

export default function SeleccionarMesaScreen() {
  const [selectedTableId, setSelectedTableId] = useState<string | null>(null);

  const tables: Table[] = [
    { id: '1', number: '1', capacity: 2, shape: 'circle', status: 'occupied', position: { top: '15%', left: '15%' } },
    { id: '2', number: '2', capacity: 2, shape: 'circle', status: 'occupied', position: { top: '15%', right: '15%' } },
    { id: '5', number: '5', capacity: 6, shape: 'square', status: 'available', position: { top: '30%', left: '38%' } },
    { id: '3', number: '3', capacity: 4, shape: 'square', status: 'available', position: { top: '50%', left: '15%' } },
    { id: '4', number: '4', capacity: 4, shape: 'square', status: 'occupied', position: { top: '50%', right: '15%' } },
    { id: '6', number: '6', capacity: 2, shape: 'circle', status: 'occupied', position: { bottom: '10%', left: '42%' } },
  ];

  const availableTables = tables.filter(t => t.status === 'available');

  const handleSelectTable = (table: Table) => {
    if (table.status === 'available') {
      setSelectedTableId(table.id);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      
      {/* Cabecera Superior */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <MaterialIcons name="chevron-left" size={32} color="#FFFFFF" />
        </TouchableOpacity>
        <View>
          <Text style={styles.headerTitle}>Selecciona tu mesa</Text>
          <Text style={styles.headerSubtitle}>4 de junio • 12:30 • 3 personas</Text>
        </View>
      </View>

      <ScrollView 
        showsVerticalScrollIndicator={false} 
        // Damos más espacio al final si el botón flotante está visible
        contentContainerStyle={[styles.scrollContent, { paddingBottom: selectedTableId ? 140 : 40 }]}
      >
        
        {/* Tarjeta del Mapa de Mesas */}
        <View style={styles.mapCard}>
          <View style={styles.mapContainer}>
            {tables.map((table) => {
              const isAvailable = table.status === 'available';
              const isSelected = selectedTableId === table.id;

              return (
                <TouchableOpacity
                  key={table.id}
                  activeOpacity={isAvailable ? 0.6 : 1}
                  onPress={() => handleSelectTable(table)}
                  style={[
                    styles.tableBase,
                    table.shape === 'circle' ? styles.tableCircle : styles.tableSquare,
                    table.position,
                    isAvailable ? styles.tableAvailable : styles.tableOccupied,
                    isSelected && styles.tableSelected
                  ]}
                >
                  {/* Icono de Check en el mapa para la mesa seleccionada */}
                  {isSelected && (
                    <MaterialIcons name="check" size={16} color="#FFFFFF" style={{ marginBottom: -2 }} />
                  )}
                  <Text style={[
                    styles.tableText, 
                    isAvailable ? styles.textAvailable : styles.textOccupied,
                    isSelected && styles.textSelected
                  ]}>
                    {table.number}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Leyenda */}
          <View style={styles.legendContainer}>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, styles.legendAvailable]} />
              <Text style={styles.legendText}>Disponible</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, styles.legendOccupied]} />
              <Text style={styles.legendText}>Ocupada</Text>
            </View>
          </View>
        </View>

        {/* Lista de Mesas Disponibles */}
        <Text style={styles.sectionTitle}>Mesas disponibles</Text>

        {availableTables.map((table) => {
          const isSelected = selectedTableId === table.id;

          return (
            <TouchableOpacity 
              key={table.id} 
              style={[styles.listCard, isSelected && styles.listCardSelected]}
              activeOpacity={0.7}
              onPress={() => handleSelectTable(table)}
            >
              {/* Icono de la mesa en la lista */}
              <View style={[
                styles.listIconBase, 
                table.shape === 'circle' ? styles.tableCircle : styles.tableSquare,
                isSelected && styles.listIconBaseSelected // Cambia el color del cuadrito si está seleccionado
              ]}>
                <Text style={[styles.listIconText, isSelected && styles.textSelected]}>{table.number}</Text>
              </View>
              
              {/* Detalles de la mesa */}
              <View style={styles.listDetails}>
                <Text style={[styles.listTitle, isSelected && styles.textSelected]}>Mesa {table.number}</Text>
                <Text style={[styles.listSubtitle, isSelected && styles.listSubtitleSelected]}>Hasta {table.capacity} personas</Text>
              </View>

              {/* Icono de Check a la derecha en la lista */}
              {isSelected && (
                <MaterialIcons name="check" size={24} color="#FFFFFF" style={styles.listCheckIcon} />
              )}
            </TouchableOpacity>
          );
        })}

      </ScrollView>

      {/* BOTÓN FLOTANTE DE CONFIRMAR (Solo aparece si hay una mesa seleccionada) */}
      {selectedTableId && (
        <View style={styles.floatingButtonContainer}>
          <TouchableOpacity 
            style={styles.confirmButton} 
            activeOpacity={0.9}
            onPress={() => router.push('/datos_contacto' as any)}
          >
            <Text style={styles.confirmButtonText}>Confirmar Mesa</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Barra de Navegación Inferior */}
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
  container: {
    flex: 1,
    backgroundColor: '#FAF7F2',
  },
  header: {
    backgroundColor: '#8A4C27',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 10,
  },
  backButton: {
    padding: 5,
    marginRight: 10,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    color: '#E8E0D5',
    fontSize: 13,
    marginTop: 2,
  },
  scrollContent: {
    padding: 20,
  },
  
  // Mapa de Mesas
  mapCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 3,
    marginBottom: 30,
  },
  mapContainer: {
    height: 280,
    borderWidth: 1.5,
    borderColor: '#D3C9C1',
    borderStyle: 'dashed',
    borderRadius: 16,
    position: 'relative', 
    marginBottom: 20,
  },
  
  // Mesas Base
  tableBase: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
  },
  tableCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  tableSquare: {
    width: 60,
    height: 60,
    borderRadius: 12,
  },
  tableAvailable: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#A27054',
  },
  tableOccupied: {
    backgroundColor: '#F5EFE9', 
    borderWidth: 0,
  },
  tableSelected: {
    backgroundColor: '#8A4C27', 
    borderColor: '#8A4C27',
    shadowColor: '#8A4C27',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 6,
  },
  tableText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  textAvailable: {
    color: '#2D1A0D',
  },
  textOccupied: {
    color: '#A89F96', 
  },
  textSelected: {
    color: '#FFFFFF',
  },

  // Leyenda
  legendContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 30,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  legendDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    marginRight: 8,
  },
  legendAvailable: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#A27054',
  },
  legendOccupied: {
    backgroundColor: '#F5EFE9',
  },
  legendText: {
    fontSize: 14,
    color: '#5C4A3D',
  },

  // Lista Inferior
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2D1A0D',
    marginBottom: 15,
  },
  listCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E8E0D5',
    borderRadius: 16,
    padding: 15,
    marginBottom: 12,
  },
  listCardSelected: {
    backgroundColor: '#8A4C27', // Fondo café al seleccionar en la lista
    borderColor: '#8A4C27',
  },
  listIconBase: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#E8E0D5', 
  },
  listIconBaseSelected: {
    backgroundColor: '#A27054', // Un café más claro para que resalte el número
  },
  listIconText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2D1A0D',
  },
  listDetails: {
    marginLeft: 15,
  },
  listTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2D1A0D',
    marginBottom: 4,
  },
  listSubtitle: {
    fontSize: 13,
    color: '#5C4A3D',
  },
  listSubtitleSelected: {
    color: '#E8E0D5', // Gris clarito para el subtítulo cuando está seleccionado
  },
  listCheckIcon: {
    marginLeft: 'auto', // Empuja el check hacia el extremo derecho
  },

  // Botón Flotante
  floatingButtonContainer: {
    position: 'absolute',
    bottom: 150, 
    left: 20,
    right: 20,
    zIndex: 10,
  },
  confirmButton: {
    backgroundColor: '#D66827',
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 6,
  },
  confirmButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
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
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 10,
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