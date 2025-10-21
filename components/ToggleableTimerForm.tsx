import React, { useState } from 'react';
import { View, TouchableOpacity, StyleSheet, Text } from 'react-native';
import TimerForm from './TimerForm'; // Daha önce oluşturduğumuz formu kullanıyoruz
import { TimerType } from '../app/(tabs)/index'; 
import { Ionicons } from '@expo/vector-icons'; // Expo ikon kütüphanesi

// Yeni Timer oluşturma prop'u. Elapsed ve isRunning hariç diğer veriler beklenir.
interface ToggleableTimerFormProps {
  onFormSubmit: (timer: Omit<TimerType, 'id' | 'elapsed' | 'isRunning'>) => void;
}

export default function ToggleableTimerForm(props: ToggleableTimerFormProps) {
  // Formun açık mı kapalı mı olduğunu tutan state
  const [isOpen, setIsOpen] = useState(false);

  // Formu açar
  const handleFormOpen = () => {
    setIsOpen(true);
  };

  // Formu kapatır
  const handleFormClose = () => {
    setIsOpen(false);
  };
  
  // Form Submit olduğunda çalışır
  const handleFormSubmit = (timer: Omit<TimerType, 'isRunning' | 'elapsed'>) => {
    // ID'yi dışarıda oluşturduğumuz için burada sadece title ve project'i App.js'e göndeririz
    props.onFormSubmit({
      title: timer.title,
      project: timer.project,
    });
    setIsOpen(false); // Submit sonrası formu kapat
  };

  // --- Render (Görüntüleme) ---

  if (isOpen) {
    // 1. Durum: Form Açık
    // Burada TimerForm'u, başlangıç değerleri olmadan (yeni kayıt modu) render ediyoruz
    return (
      <View style={styles.container}>
        <TimerForm
          onFormSubmit={handleFormSubmit}
          onFormClose={handleFormClose}
        />
      </View>
    );
  }

  // 2. Durum: Form Kapalı (Artı (+) Düğmesi)
  return (
    <View style={styles.container}>
      <TouchableOpacity 
        style={styles.button} 
        onPress={handleFormOpen}
      >
        <Ionicons name="add" size={30} color="#4A90E2" />
      </TouchableOpacity>
    </View>
  );
}

// --- Stil Tanımları ---
const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#fff',
    borderColor: '#E6E6E6',
    borderWidth: 1,
    borderRadius: 10,
    padding: 10,
    alignItems: 'center',
    justifyContent: 'center',
    height: 60,
    // Görseldeki gibi sade bir artı butonu için stil
  },
});