import React, { useState } from 'react';
import Timer from './Timer';     // Kendi oluşturacağınız Timer bileşeni
import TimerForm from './TimerForm'; // Kendi oluşturacağınız TimerForm bileşeni
import { TimerType } from '../app/(tabs)/index'; 
 // index.tsx dosyasındaki tipi içeri aktarıyoruz

// EditableTimer'ın alacağı Props'lar
interface EditableTimerProps extends TimerType {
  // TimerType'daki tüm özellikleri (id, title, project, elapsed, isRunning) içerir
  
  onStartPress: (id: string) => void;
  onStopPress: (id: string) => void;
  onFormSubmit: (timer: Omit<TimerType, 'isRunning' | 'elapsed'>) => void;
  onRemovePress: (id: string) => void;
  formatTime: (ms: number) => string; // Süre formatlama fonksiyonu
}

export default function EditableTimer(props: EditableTimerProps) {
  // editFormOpen: True ise Form (Mor Kutu), False ise Timer (Yeşil Kutu) gösterilir
  const [editFormOpen, setEditFormOpen] = useState(false);

  // --- Olay İşleyiciler ---

  // Edit (Düzenle) düğmesine basılınca formu açar
  const handleEditPress = () => {
    setEditFormOpen(true);
  };

  // Cancel (İptal) düğmesine basılınca formu kapatır
  const handleCancelPress = () => {
    setEditFormOpen(false);
  };
  
  // TimerForm'dan gelen veriyi alıp, App.js'e iletir ve formu kapatır
  const handleSubmit = (timer: Omit<TimerType, 'isRunning' | 'elapsed'>) => {
    props.onFormSubmit(timer);
    setEditFormOpen(false);
  };

  // --- Render (Görüntüleme) ---

  if (editFormOpen) {
    // 1. Durum: Düzenleme Formu Açık (Mor Kutu)
    return (
      <TimerForm
        id={props.id}
        title={props.title}
        project={props.project}
        onFormSubmit={handleSubmit}
        onFormClose={handleCancelPress} // Cancel düğmesi için
      />
    );
  }
  
  // 2. Durum: Normal Timer Görünümü (Yeşil Kutu)
  return (
    <Timer
      id={props.id}
      title={props.title}
      project={props.project}
      elapsed={props.elapsed}
      isRunning={props.isRunning}
      
      // Düğme İşlevleri
      onEditPress={handleEditPress}     // Edit düğmesine basılınca formu aç
      onRemovePress={() => props.onRemovePress(props.id)} // Remove düğmesine basılınca silme işlevini çağır
      onStartPress={() => props.onStartPress(props.id)}   // Start düğmesine basılınca başlat
      onStopPress={() => props.onStopPress(props.id)}     // Stop düğmesine basılınca durdur
      
      formatTime={props.formatTime} // Süre formatlama fonksiyonunu aktar
    />
  );
}