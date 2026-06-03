import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';

export default function ReservarMesaScreen() {
  // Estados iniciales en null (sin selección)
  const [selectedDate, setSelectedDate] = useState<number | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [selectedPeople, setSelectedPeople] = useState<number | null>(null);
  
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);

  // Datos para la interfaz basados en el diseño
  const quickDates = [
    { id: 2, dayOfWeek: 'mar', day: '2', month: 'jun' },
    { id: 3, dayOfWeek: 'mié', day: '3', month: 'jun' },
    { id: 4, dayOfWeek: 'jue', day: '4', month: 'jun' },
    { id: 5, dayOfWeek: 'vie', day: '5', month: 'jun' },
    { id: 6, dayOfWeek: 'sáb', day: '6', month: 'jun' },
    { id: 7, dayOfWeek: 'dom', day: '7', month: 'jun' },
    { id: 8, dayOfWeek: 'lun', day: '8', month: 'jun' },
  ];

  const timeSlots = [
    '12:00', '12:30', '13:00', '13:30',
    '14:00', '14:30', '18:00', '18:30',
    '19:00', '19:30', '20:00', '20:30',
    '21:00', '21:30'
  ];
  
  const peopleOptions = [1, 2, 3, 4, 5, 6, 7, 8];

  // Generador de días para el calendario
  const renderCalendarDays = () => {
    const daysInMonth = 30;
    const firstDayOffset = 1; // 1 = Lunes
    const daysArray = [];

    for (let i = 0; i < firstDayOffset; i++) {
      daysArray.push(<View key={`empty-${i}`} style={styles.calendarDayCell} />);
    }

    for (let i = 1; i <= daysInMonth; i++) {
      const isPast = i < 2; // Simulamos que hoy es 2
      const isSelected = selectedDate === i;

      daysArray.push(
        <TouchableOpacity 
          key={i} 
          style={[styles.calendarDayCell, isSelected && styles.boxActive]}
          disabled={isPast}
          onPress={() => setSelectedDate(i)}
          activeOpacity={0.7}
        >
          <Text style={[styles.calendarDayText, isPast && styles.calendarDayPast, isSelected && styles.textActive]}>
            {i}
          </Text>
        </TouchableOpacity>
      );
    }
    return daysArray;
  };

  const canContinue = selectedDate !== null && selectedTime !== null && selectedPeople !== null;

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      
      {/* CABECERA (Fondo Café) */}
      <View style={styles.header}>
        <View style={{ height: 40 }} /> 
        <View style={styles.headerRow}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Feather name="chevron-left" size={28} color="#FFFFFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Reservar Mesa</Text>
          <View style={{ width: 28 }} />
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* SECCIÓN 1: FECHA */}
        <View style={styles.sectionHeader}>
          <View style={styles.sectionTitleRow}>
            <Feather name="calendar" size={18} color="#8A4C27" />
            <Text style={styles.sectionTitle}>Selecciona una fecha</Text>
          </View>
          <TouchableOpacity onPress={() => setIsCalendarOpen(!isCalendarOpen)}>
            <Text style={styles.toggleCalendarText}>
              {isCalendarOpen ? 'Cerrar calendario' : 'Ver calendario completo'}
            </Text>
          </TouchableOpacity>
        </View>

        {isCalendarOpen ? (
          /* CALENDARIO DESPLEGABLE */
          <View style={styles.calendarCard}>
            <View style={styles.calendarHeader}>
              <Feather name="chevron-left" size={20} color="#2D1A0D" />
              <Text style={styles.calendarMonth}>Junio 2026</Text>
              <Feather name="chevron-right" size={20} color="#2D1A0D" />
            </View>
            <View style={styles.calendarWeekDays}>
              {['D', 'L', 'M', 'M', 'J', 'V', 'S'].map((day, idx) => (
                <Text key={idx} style={styles.weekDayText}>{day}</Text>
              ))}
            </View>
            <View style={styles.calendarGrid}>
              {renderCalendarDays()}
            </View>
          </View>
        ) : (
          /* FECHAS (Grilla Cuadrada Original) */
          <View style={styles.gridContainer}>
            {quickDates.map((item) => (
              <TouchableOpacity 
                key={item.id} 
                style={[styles.dateBox, selectedDate === item.id && styles.boxActive]}
                onPress={() => setSelectedDate(item.id)}
                activeOpacity={0.7}
              >
                <Text style={[styles.dateDayOfWeek, selectedDate === item.id && styles.textActive]}>{item.dayOfWeek}</Text>
                <Text style={[styles.dateDayNumber, selectedDate === item.id && styles.textActive]}>{item.day}</Text>
                <Text style={[styles.dateMonth, selectedDate === item.id && styles.textActive]}>{item.month}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* SECCIÓN 2: HORA */}
        <View style={[styles.sectionHeader, { marginTop: 30 }]}>
          <View style={styles.sectionTitleRow}>
            <Feather name="clock" size={18} color="#8A4C27" />
            <Text style={styles.sectionTitle}>Selecciona la hora</Text>
          </View>
        </View>
        
        {/* GRILLA DE HORAS (4 Columnas) */}
        <View style={styles.gridContainer}>
          {timeSlots.map((time, index) => (
            <TouchableOpacity 
              key={index} 
              style={[styles.timeBox, selectedTime === time && styles.boxActive]}
              onPress={() => setSelectedTime(time)}
              activeOpacity={0.7}
            >
              <Text style={[styles.timeText, selectedTime === time && styles.textActive]}>{time}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* SECCIÓN 3: PERSONAS */}
        <View style={[styles.sectionHeader, { marginTop: 30 }]}>
          <View style={styles.sectionTitleRow}>
            <Feather name="users" size={18} color="#8A4C27" />
            <Text style={styles.sectionTitle}>Número de personas</Text>
          </View>
        </View>
        
        {/* GRILLA DE PERSONAS (4 Columnas con icono) */}
        <View style={styles.gridContainer}>
          {peopleOptions.map((num) => (
            <TouchableOpacity 
              key={num} 
              style={[styles.peopleBox, selectedPeople === num && styles.boxActive]}
              onPress={() => setSelectedPeople(num)}
              activeOpacity={0.7}
            >
              <Feather name="user" size={14} color={selectedPeople === num ? '#FFFFFF' : '#2D1A0D'} style={{ marginBottom: 4 }} />
              <Text style={[styles.peopleText, selectedPeople === num && styles.textActive]}>{num}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* BOTÓN CONTINUAR */}
        <TouchableOpacity 
          style={[styles.continueButton, !canContinue && styles.continueButtonDisabled]}
          disabled={!canContinue}
          onPress={() => router.push('/seleccionar_mesa' as any)}
          activeOpacity={0.8}
        >
          <Text style={styles.continueButtonText}>Continuar</Text>
        </TouchableOpacity>

      </ScrollView>

      {/* BARRA DE NAVEGACIÓN INFERIOR (Cliente) */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItemActive}>
          <Feather name="home" size={24} color="#FFFFFF" />
          <Text style={styles.navTextActive}>Inicio</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem} onPress={() => router.push('/pedidos' as any)}>
          <Feather name="shopping-cart" size={24} color="#5C4A3D" />
          <Text style={styles.navText}>Pedidos</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem} onPress={() => router.push('/perfil_cliente' as any)}>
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
  
  // Header Café Sólido
  header: { backgroundColor: '#8A4C27', paddingHorizontal: 20, paddingBottom: 20 },
  headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  backButton: { padding: 5 },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#FFFFFF' },
  
  scrollContent: { padding: 20, paddingBottom: 40 },
  
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  sectionTitleRow: { flexDirection: 'row', alignItems: 'center' },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: '#2D1A0D', marginLeft: 8 },
  toggleCalendarText: { fontSize: 13, color: '#8A4C27', fontWeight: 'bold' },
  
  // Grillas Comunes
  gridContainer: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, justifyContent: 'flex-start' },
  
  // Cajas de Fecha (Estilo Original)
  dateBox: { width: '22.5%', backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E8E0D5', borderRadius: 12, paddingVertical: 12, alignItems: 'center', justifyContent: 'center' },
  dateDayOfWeek: { fontSize: 12, color: '#2D1A0D', fontWeight: 'bold', marginBottom: 2 },
  dateDayNumber: { fontSize: 18, fontWeight: 'bold', color: '#2D1A0D', marginBottom: 2 },
  dateMonth: { fontSize: 12, color: '#8A7A6D' },

  // Cajas de Hora (4 Columnas)
  timeBox: { width: '22.5%', backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E8E0D5', borderRadius: 12, paddingVertical: 12, alignItems: 'center' },
  timeText: { fontSize: 13, fontWeight: '600', color: '#2D1A0D' },
  
  // Cajas de Personas (4 Columnas)
  peopleBox: { width: '22.5%', backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E8E0D5', borderRadius: 12, paddingVertical: 12, alignItems: 'center' },
  peopleText: { fontSize: 14, fontWeight: 'bold', color: '#2D1A0D' },

  // Estados Activos
  boxActive: { backgroundColor: '#8A4C27', borderColor: '#8A4C27' },
  textActive: { color: '#FFFFFF' },

  // Calendario Desplegable
  calendarCard: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 20, borderWidth: 1, borderColor: '#E8E0D5', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
  calendarHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  calendarMonth: { fontSize: 16, fontWeight: 'bold', color: '#2D1A0D' },
  calendarWeekDays: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 10 },
  weekDayText: { width: 30, textAlign: 'center', fontSize: 12, color: '#8A7A6D' },
  calendarGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-around' },
  calendarDayCell: { width: '14.28%', aspectRatio: 1, justifyContent: 'center', alignItems: 'center', marginBottom: 5 },
  calendarDayText: { fontSize: 14, color: '#2D1A0D' },
  calendarDayPast: { color: '#D3C9C1' },

  // Botón Continuar (Al final del Scroll)
  continueButton: { backgroundColor: '#D66827', paddingVertical: 16, borderRadius: 14, alignItems: 'center', marginTop: 40 },
  continueButtonDisabled: { backgroundColor: '#D3C9C1' },
  continueButtonText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },

  // Navegación Inferior
  bottomNav: { flexDirection: 'row', backgroundColor: '#FFFFFF', paddingVertical: 10, paddingHorizontal: 15, justifyContent: 'space-between', alignItems: 'center', borderTopWidth: 1, borderColor: '#E0E0E0' },
  navItem: { alignItems: 'center', justifyContent: 'center', paddingVertical: 8, paddingHorizontal: 12 },
  navItemActive: { alignItems: 'center', justifyContent: 'center', backgroundColor: '#8A4C27', paddingVertical: 8, paddingHorizontal: 20, borderRadius: 16 },
  navText: { fontSize: 12, color: '#6D3C1F', marginTop: 4 },
  navTextActive: { fontSize: 12, color: '#FFFFFF', marginTop: 4, fontWeight: 'bold' },
});