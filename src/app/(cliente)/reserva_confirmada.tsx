import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons, Feather } from '@expo/vector-icons';
import { router } from 'expo-router';

export default function ReservaConfirmadaScreen() {
  
  const DetailRow = ({ iconName, title, value }: { iconName: any, title: string, value: string }) => (
    <View style={styles.detailRow}>
      <View style={styles.iconCircle}>
        <Feather name={iconName} size={20} color="#8A4C27" />
      </View>
      <View style={styles.detailTextContainer}>
        <Text style={styles.detailTitle}>{title}</Text>
        <Text style={styles.detailValue}>{value}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* SECCIÓN 1: Mensaje de Éxito */}
        <View style={styles.successHeader}>
          <View style={styles.successIconContainer}>
            <MaterialIcons name="check-circle-outline" size={50} color="#FFFFFF" />
          </View>
          <Text style={styles.successTitle}>¡Reservación Confirmada!</Text>
          <Text style={styles.successSubtitle}>Te enviamos un correo a neyracarijeanpol@gmail.com</Text>
        </View>

        {/* SECCIÓN 2: Tarjeta tipo Ticket */}
        <View style={styles.ticketCard}>
          
          <View style={styles.ticketHeader}>
            <Text style={styles.ticketHeaderTitle}>Número de Confirmación</Text>
            <Text style={styles.ticketHeaderNumber}>RA33829331</Text>
          </View>

          <View style={styles.ticketBody}>
            
            <DetailRow iconName="calendar" title="Fecha" value="miércoles, 3 de junio de 2026" />
            <DetailRow iconName="clock" title="Hora" value="13:00" />
            <DetailRow iconName="users" title="Personas" value="3 personas" />
            <DetailRow iconName="map-pin" title="Mesa" value="Mesa #5" />

            <View style={styles.notesContainer}>
              <Text style={styles.detailTitle}>Notas especiales</Text>
              <Text style={styles.notesValue}>Ninguna</Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.titularContainer}>
              <Text style={styles.detailTitle}>Datos del titular</Text>
              <Text style={styles.titularName}>Jeanpol Neyra</Text>
              <Text style={styles.titularText}>neyracarijeanpol@gmail.com</Text>
              <Text style={styles.titularText}>941884328</Text>
            </View>

            <TouchableOpacity style={styles.downloadButton} activeOpacity={0.8}>
              <Feather name="download" size={20} color="#2D1A0D" style={{ marginRight: 10 }} />
              <Text style={styles.downloadButtonText}>Descargar Comprobante</Text>
            </TouchableOpacity>

          </View>
        </View>

        {/* SECCIÓN 3: Caja de "Importante" */}
        <View style={styles.importantBox}>
          <Text style={styles.importantTitle}>Importante:</Text>
          
          <View style={styles.bulletRow}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.bulletText}>Llega 10 minutos antes de tu reservación</Text>
          </View>
          <View style={styles.bulletRow}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.bulletText}>Presenta este código en el restaurante</Text>
          </View>
          <View style={styles.bulletRow}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.bulletText}>Cancelaciones con 2 horas de anticipación</Text>
          </View>
        </View>

        {/* SECCIÓN 4: Botón de Volver al Inicio (Normal, no flotante) */}
        <TouchableOpacity 
          style={styles.returnButton} 
          activeOpacity={0.9}
          onPress={() => router.push('/perfil_cliente' as any)}
        >
          <Text style={styles.returnButtonText}>Volver al Inicio</Text>
        </TouchableOpacity>

      </ScrollView>

      {/* Barra de Navegación Inferior */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItemActive} onPress={() => router.push('/perfil_cliente' as any)}>
          <MaterialIcons name="home" size={26} color="#FFFFFF" />
          <Text style={styles.navTextActive}>Inicio</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem}>
          <MaterialIcons name="shopping-cart" size={26} color="#6D3C1F" 
          onPress={() => router.push('/pedidos' as any)}/>
          <Text style={styles.navText}>Pedidos</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem}>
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
  scrollContent: {
    padding: 20,
    paddingTop: 40,
    paddingBottom: 40,
  },
  
  // Encabezado de Éxito
  successHeader: {
    alignItems: 'center',
    marginBottom: 30,
  },
  successIconContainer: {
    width: 80,
    height: 80,
    backgroundColor: '#8A4C27',
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  successTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2D1A0D',
    marginBottom: 8,
  },
  successSubtitle: {
    fontSize: 14,
    color: '#5C4A3D',
    textAlign: 'center',
  },

  // Tarjeta Ticket Principal
  ticketCard: {
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
    marginBottom: 25,
  },
  ticketHeader: {
    backgroundColor: '#F5EFE9', 
    padding: 20,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  ticketHeaderTitle: {
    fontSize: 13,
    color: '#5C4A3D',
    marginBottom: 5,
  },
  ticketHeaderNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#8A4C27',
  },
  ticketBody: {
    padding: 20,
    backgroundColor: '#FFFFFF',
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
  },

  // Filas de Detalles
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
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
  detailTextContainer: {
    flex: 1,
  },
  detailTitle: {
    fontSize: 13,
    color: '#5C4A3D',
    marginBottom: 2,
  },
  detailValue: {
    fontSize: 16,
    color: '#2D1A0D',
  },
  notesContainer: {
    marginTop: 5,
    marginBottom: 10,
  },
  notesValue: {
    fontSize: 15,
    color: '#2D1A0D',
    marginTop: 4,
  },

  // Divisor y Titular
  divider: {
    height: 1,
    backgroundColor: '#E8E0D5',
    marginVertical: 20,
  },
  titularContainer: {
    marginBottom: 25,
  },
  titularName: {
    fontSize: 16,
    color: '#2D1A0D',
    marginTop: 10,
    marginBottom: 4,
  },
  titularText: {
    fontSize: 14,
    color: '#5C4A3D',
    marginBottom: 4,
  },

  // Botón de Descarga
  downloadButton: {
    flexDirection: 'row',
    backgroundColor: '#E8E0D5',
    borderRadius: 12,
    paddingVertical: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  downloadButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2D1A0D',
  },

  // Caja Importante
  importantBox: {
    backgroundColor: '#EBE2D5',
    borderRadius: 16,
    padding: 20,
    marginBottom: 25, // Separación con el botón que va debajo
  },
  importantTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#2D1A0D',
    marginBottom: 12,
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  bullet: {
    fontSize: 14,
    color: '#5C4A3D',
    marginRight: 8,
    lineHeight: 20,
  },
  bulletText: {
    flex: 1,
    fontSize: 14,
    color: '#5C4A3D',
    lineHeight: 20,
  },

  // Botón Volver al Inicio (Nuevo)
  returnButton: {
    backgroundColor: '#D66827', // Naranja primario de los botones de acción
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
  },
  returnButtonText: {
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