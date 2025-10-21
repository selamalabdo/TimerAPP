import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import EditableTimer from '@/components/EditableTimer';
import ToggleableTimerForm from '@/components/ToggleableTimerForm'; 
import { formatTime } from '@/utils/TimerUtils'; // Süre formatlama yardımcı fonksiyonunuz

// --- Type Tanımları (TypeScript için) ---
// Timer objelerinin yapısını tanımlarız
export interface TimerType {
  id: string;
  title: string;
  project: string;
  elapsed: number; // Milisaniye cinsinden geçen süre
  isRunning: boolean;
}

// Örnek Başlangıç Verisi
const initialTimers: TimerType[] = [
  {
    id: '1',
    title: 'Mow the lawn',
    project: 'House Chores',
    elapsed: 5461000, // 01:31:01
    isRunning: false,
  },
  {
    id: '2',
    title: 'Clear paper jam',
    project: 'Office Chores',
    elapsed: 1277000, // 00:21:17
    isRunning: true,
  },
];


// --- Ana Bileşen ---
export default function TimersScreen() {
  const [timers, setTimers] = useState<TimerType[]>(initialTimers);

  // --- TEMEL İŞLEVLER ---

  // 1. Yeni Timer Ekleme
  const handleCreateSubmit = (timer: Omit<TimerType, 'id' | 'elapsed' | 'isRunning'>) => {
    const newTimer: TimerType = {
      id: String(Date.now()), // Basit bir benzersiz ID
      ...timer,
      elapsed: 0,
      isRunning: false,
    };
    setTimers([newTimer, ...timers]);
  };

  // 2. Timer Başlatma / Durdurma
  const toggleTimer = (timerId: string) => {
    setTimers(prevTimers =>
      prevTimers.map(timer => {
        if (timer.id === timerId) {
          return { ...timer, isRunning: !timer.isRunning };
        }
        return timer;
      })
    );
  };
  
  // 3. Timer Güncelleme (Formdan gelen veriyi kaydetme)
  const handleUpdateSubmit = (timer: Omit<TimerType, 'isRunning' | 'elapsed'>) => {
    setTimers(prevTimers =>
      prevTimers.map(t => {
        if (t.id === timer.id) {
          return { ...t, title: timer.title, project: timer.project };
        }
        return t;
      })
    );
  };

  // 4. Timer Silme
  const handleRemovePress = (timerId: string) => {
    setTimers(prevTimers => prevTimers.filter(timer => timer.id !== timerId));
  };


  // --- SÜRE GÜNCELLEME MANTIĞI (useEffect Hook'u) ---

  useEffect(() => {
    // 1 saniyelik aralıklarla çalışan timer'ı başlat
    const interval = setInterval(() => {
      setTimers(prevTimers =>
        prevTimers.map(timer => {
          // Sadece çalışan timer'ların süresini artır
          if (timer.isRunning) {
            return { ...timer, elapsed: timer.elapsed + 1000 };
          }
          return timer;
        })
      );
    }, 1000); 

    // Bileşen ekrandan kalktığında (unmount) interval'ı temizle
    return () => clearInterval(interval); 
  }, []); // Boş dizi, sadece bir kere çalışmasını sağlar


  return (
    <View style={styles.container}>
      {/* Başlık kısmı (Görselde 'Timers' yazıyor) */}
      <Text style={styles.header}>Timers</Text>
      
      <ScrollView style={styles.scrollArea}>
        {/* Yeni Timer Ekleme Formu */}
        {/* ToggleableTimerForm prop'ları:
             - onFormSubmit: Yeni timer oluşturulduğunda çağrılır
        */}
        <ToggleableTimerForm 
            onFormSubmit={handleCreateSubmit} 
        />
        
        {/* Timer Listesi */}
        {timers.map(timer => (
          <EditableTimer
            key={timer.id}
            {...timer} // Tüm timer verilerini props olarak gönderir (id, title, project, elapsed, isRunning)
            
            // İşlevleri prop olarak gönderir
            onStartPress={toggleTimer}
            onStopPress={toggleTimer}
            onFormSubmit={handleUpdateSubmit}
            onRemovePress={handleRemovePress}
            
            // FormatTime fonksiyonunu da gönderebiliriz (ya da EditableTimer içinde kullanırız)
            formatTime={formatTime} 
          />
        ))}
      </ScrollView>
    </View>
  );
}

// --- Stil Tanımları ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50, // Üst kısımda boşluk bırakmak için
    backgroundColor: '#f5f5f5',
  },
  header: {
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
    paddingVertical: 10,
  },
  scrollArea: {
    paddingHorizontal: 15,
  },
});