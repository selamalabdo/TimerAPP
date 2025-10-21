import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

// Timer'ın alacağı Props'lar (EditableTimer'dan geliyor)
interface TimerProps {
  id: string;
  title: string;
  project: string;
  elapsed: number; // Milisaniye
  isRunning: boolean;
  
  onEditPress: () => void;
  onRemovePress: () => void;
  onStartPress: () => void;
  onStopPress: () => void;
  
  formatTime: (ms: number) => string; // Süre formatlama fonksiyonu
}

export default function Timer(props: TimerProps) {
  
  // Süreyi formatlayarak ekranda gösterilecek metni hazırlıyoruz
  const timeString = props.formatTime(props.elapsed);

  // Başlat/Durdur Düğmesi İçin Ayrı Bir Bileşen
  const renderActionContainer = () => {
    if (props.isRunning) {
      // Eğer çalışıyorsa: Kırmızı "Stop" düğmesi
      return (
        <TouchableOpacity 
          style={[styles.button, styles.stopButton]} 
          onPress={props.onStopPress}
        >
          <Text style={styles.buttonTextStop}>Stop</Text>
        </TouchableOpacity>
      );
    } 
    
    // Eğer durmuşsa: Yeşil "Start" düğmesi
    return (
      <TouchableOpacity 
        style={[styles.button, styles.startButton]} 
        onPress={props.onStartPress}
      >
        <Text style={styles.buttonTextStart}>Start</Text>
      </TouchableOpacity>
    );
  };
  
  return (
    <View style={styles.timerContainer}>
      {/* Başlık ve Proje Alanı */}
      <Text style={styles.title}>{props.title}</Text>
      <Text style={styles.project}>{props.project}</Text>
      
      {/* Süre Alanı */}
      <Text style={styles.elapsedTime}>{timeString}</Text>

      {/* Aksiyon Düğmeleri (Edit ve Remove) */}
      <View style={styles.buttonGroup}>
        <TouchableOpacity style={styles.smallButton} onPress={props.onEditPress}>
          <Text style={styles.smallButtonText}>Edit</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.smallButton} onPress={props.onRemovePress}>
          <Text style={[styles.smallButtonText, styles.removeText]}>Remove</Text>
        </TouchableOpacity>
      </View>
      
      {/* Başlat/Durdur Düğmesi */}
      {renderActionContainer()}
    </View>
  );
}

// --- Stil Tanımları ---
const styles = StyleSheet.create({
  timerContainer: {
    backgroundColor: '#fff',
    borderColor: '#E6E6E6',
    borderWidth: 1,
    borderRadius: 10,
    padding: 15,
    marginBottom: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 3,
  },
  project: {
    fontSize: 14,
    color: '#666',
    marginBottom: 10,
  },
  elapsedTime: {
    fontSize: 40,
    fontWeight: '200',
    marginBottom: 20,
  },
  
  // Edit ve Remove Düğmeleri
  buttonGroup: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 50, // Ortalamak için iç boşluk
    marginBottom: 15,
  },
  smallButton: {
    paddingVertical: 5,
    paddingHorizontal: 15,
    borderRadius: 5,
    borderColor: '#4A90E2', // Mavi kenarlık
    borderWidth: 1,
  },
  smallButtonText: {
    color: '#4A90E2', // Mavi metin
    fontSize: 14,
  },
  removeText: {
    color: '#CC3333', // Kırmızı silme metni
    borderColor: '#CC3333', // Kırmızı kenarlık (Görselde Edit ve Remove aynı renkte görünse de bu daha kullanışlı)
  },
  
  // Start/Stop Ana Düğme
  button: {
    width: '100%',
    paddingVertical: 10,
    borderRadius: 5,
    borderWidth: 1,
    alignItems: 'center',
  },
  startButton: {
    borderColor: '#6AA74F', // Yeşil kenarlık
    backgroundColor: '#EAF6E6', // Açık yeşil arka plan (Görseldeki gibi)
  },
  stopButton: {
    borderColor: '#CC3333', // Kırmızı kenarlık
    backgroundColor: '#FFEEEE', // Açık kırmızı arka plan (Görseldeki gibi)
  },
  buttonTextStart: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#6AA74F', // Yeşil metin
  },
  buttonTextStop: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#CC3333', // Kırmızı metin
  }
});