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

export default function DatosContactoScreen() {
  // Estados para guardar lo que el usuario escribe
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [telefono, setTelefono] = useState('');
  const [notas, setNotas] = useState('');

  return (
    <SafeAreaView style={styles.container}>
      
      {/* Cabecera Superior */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <MaterialIcons name="chevron-left" size={32} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Datos de contacto</Text>
      </View>

      {/* KeyboardAvoidingView evita que el teclado tape los inputs */}
      <KeyboardAvoidingView 
        style={{ flex: 1 }} 
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView 
          showsVerticalScrollIndicator={false} 
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled" // Permite cerrar el teclado al tocar fuera
        >
          
          <Text style={styles.subtitle}>Completa tus datos para confirmar la reservación</Text>

          {/* Campo: Nombre Completo */}
          <View style={styles.inputGroup}>
            <View style={styles.labelContainer}>
              <Feather name="user" size={16} color="#4A2A18" />
              <Text style={styles.labelText}>Nombre completo</Text>
            </View>
            <TextInput
              style={styles.input}
              placeholder="Juan Pérez"
              placeholderTextColor="#A89F96"
              value={nombre}
              onChangeText={setNombre}
            />
          </View>

          {/* Campo: Correo Electrónico */}
          <View style={styles.inputGroup}>
            <View style={styles.labelContainer}>
              <Feather name="mail" size={16} color="#4A2A18" />
              <Text style={styles.labelText}>Correo electrónico</Text>
            </View>
            <TextInput
              style={styles.input}
              placeholder="juan@ejemplo.com"
              placeholderTextColor="#A89F96"
              keyboardType="email-address"
              autoCapitalize="none"
              value={correo}
              onChangeText={setCorreo}
            />
          </View>

          {/* Campo: Teléfono */}
          <View style={styles.inputGroup}>
            <View style={styles.labelContainer}>
              <Feather name="phone" size={16} color="#4A2A18" />
              <Text style={styles.labelText}>Teléfono</Text>
            </View>
            <TextInput
              style={styles.input}
              placeholder="+51 999 999 999"
              placeholderTextColor="#A89F96"
              keyboardType="phone-pad"
              value={telefono}
              onChangeText={setTelefono}
            />
          </View>

          {/* Campo: Notas Especiales (Textarea) */}
          <View style={styles.inputGroup}>
            <View style={styles.labelContainer}>
              <Feather name="message-square" size={16} color="#4A2A18" />
              <Text style={styles.labelText}>Notas especiales (opcional)</Text>
            </View>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Alergias, preferencias, celebraciones..."
              placeholderTextColor="#A89F96"
              multiline={true}
              numberOfLines={4}
              textAlignVertical="top" // Importante para que el texto inicie arriba en Android
              value={notas}
              onChangeText={setNotas}
            />
          </View>

          {/* Caja de términos y condiciones */}
          <View style={styles.disclaimerBox}>
            <Text style={styles.disclaimerText}>
              Al continuar, aceptas que tus datos serán utilizados únicamente para gestionar tu reservación.
            </Text>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>

      {/* Botón Flotante para finalizar */}
      <View style={styles.floatingButtonContainer}>
        <TouchableOpacity 
          style={styles.confirmButton} 
          activeOpacity={0.9}
          onPress={() => router.push('/reserva_confirmada' as any)}
        >
          <Text style={styles.confirmButtonText}>Finalizar Reserva</Text>
        </TouchableOpacity>
      </View>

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
  scrollContent: {
    padding: 20,
    paddingBottom: 100, // Espacio para el botón flotante
  },
  subtitle: {
    fontSize: 15,
    color: '#5C4A3D',
    marginBottom: 25,
  },
  
  // Estilos del Formulario
  inputGroup: {
    marginBottom: 20,
  },
  labelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  labelText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2D1A0D',
    marginLeft: 8,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E8E0D5',
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 14,
    fontSize: 15,
    color: '#2D1A0D',
  },
  textArea: {
    height: 100,
    paddingTop: 15,
  },

  // Caja de Aviso
  disclaimerBox: {
    backgroundColor: '#E8E0D5',
    padding: 15,
    borderRadius: 12,
    marginTop: 10,
    marginBottom: 20,
  },
  disclaimerText: {
    fontSize: 13,
    color: '#5C4A3D',
    lineHeight: 18,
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