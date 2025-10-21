import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { TimerType } from '../app/(tabs)/index'; 


// Formun alacağı Props'lar
interface TimerFormProps {
  id?: string; // Yeni bir timer oluşturuluyorsa id boş olabilir (opsiyonel)
  title?: string;
  project?: string;
  
  // Üst bileşene veri göndermek için kullanılır (Update'e basılınca)
  onFormSubmit: (timer: Omit<TimerType, 'isRunning' | 'elapsed'>) => void;
  // Cancel'a basılınca formu kapatmak için kullanılır
  onFormClose: () => void; 
}

export default function TimerForm(props: TimerFormProps) {
  // Gelen verileri veya boş değerleri başlangıç state'i olarak ayarla
  const [title, setTitle] = useState(props.title || '');
  const [project, setProject] = useState(props.project || '');

  // Formun düzenleme mi yoksa yeni ekleme mi olduğunu belirleyen metin
  const submitText = props.id ? 'Update' : 'Create';

  // --- Olay İşleyiciler ---
  
  // Update veya Create düğmesine basıldığında çalışır
  const handleSubmit = () => {
    // Tüm veriyi üst bileşene gönderir
    props.onFormSubmit({
      id: props.id || String(Date.now()), // Eğer id yoksa, yeni bir id oluşturur (Create modu için)
      title,
      project,
    });
  };

  return (
    <View style={styles.formContainer}>
      {/* Form Başlığı (Görselde 'TimerForm' yazısı bileşenin parçası gibi) */}
      

      {/* Title Alanı */}
      <View style={styles.inputContainer}>
        <Text style={styles.labelText}>Title</Text>
        <TextInput
          style={styles.textInput}
          value={title}
          onChangeText={setTitle} // Kullanıcının girdiği metni state'e kaydet
          placeholder="Timer Başlığı"
        />
      </View>

      {/* Project Alanı */}
      <View style={styles.inputContainer}>
        <Text style={styles.labelText}>Project</Text>
        <TextInput
          style={styles.textInput}
          value={project}
          onChangeText={setProject} // Kullanıcının girdiği metni state'e kaydet
          placeholder="Proje Adı"
        />
      </View>

      {/* Aksiyon Düğmeleri (Update/Create ve Cancel) */}
      <View style={styles.buttonGroup}>
        {/* Update / Create Düğmesi */}
        <TouchableOpacity 
          style={[styles.button, styles.updateButton]} 
          onPress={handleSubmit}
        >
          <Text style={styles.buttonText}>{submitText}</Text>
        </TouchableOpacity>

        {/* Cancel Düğmesi */}
        <TouchableOpacity 
          style={[styles.button, styles.cancelButton]} 
          onPress={props.onFormClose}
        >
          <Text style={styles.buttonText}>Cancel</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// --- Stil Tanımları ---
const styles = StyleSheet.create({
  formContainer: {
    backgroundColor: '#9370DB10', // Görseldeki mor arka plan renginin hafif bir tonu
    borderColor: '#9370DB',
    borderWidth: 2,
    borderRadius: 10,
    padding: 15,
    marginBottom: 20,
    position: 'relative',
  },
  header: {
    position: 'absolute',
    top: -15,
    right: 10,
    backgroundColor: '#9370DB', // Mor renkli başlık etiketi
    color: 'white',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    fontWeight: 'bold',
    fontSize: 12,
  },
  inputContainer: {
    marginBottom: 15,
    width: '100%',
  },
  labelText: {
    fontWeight: 'bold',
    fontSize: 14,
    marginBottom: 5,
  },
  textInput: {
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 10,
    backgroundColor: '#fff',
  },
  buttonGroup: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 10,
  },
  button: {
    paddingVertical: 10,
    paddingHorizontal: 25,
    borderRadius: 5,
    marginLeft: 10,
    alignItems: 'center',
    minWidth: 80,
  },
  updateButton: {
    backgroundColor: '#6AA74F', // Yeşil Update düğmesi
  },
  cancelButton: {
    backgroundColor: '#CC3333', // Kırmızı Cancel düğmesi
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
});