import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  SectionList,
  Alert,
  StyleSheet,
  Keyboard,
} from 'react-native';

function parseDateString(str){
  if(!str) return null;
  const parts = str.split('/');
  if(parts.length !== 3) return null;
  const d = new Date(Number(parts[2]), Number(parts[1]) - 1, Number(parts[0]));
  if(isNaN(d.getTime())) return null;
  return d;
}

function formatDate(d){
  return `${String(d.getDate()).padStart(2,'0')}/${String(d.getMonth()+1).padStart(2,'0')}/${d.getFullYear()}`;
}

function getTodayString(){
  return formatDate(new Date());
}

export default function Conteudo(){
  const [text, setText] = useState('');
  const [dateText, setDateText] = useState('');
  const [tasks, setTasks] = useState([]);
  const todayString = getTodayString();

  const sections = useMemo(() => {
    const map = new Map();
    tasks.forEach(t => {
      const key = t.dateStr;
      if(!map.has(key)) map.set(key, []);
      map.get(key).push(t);
    });
    const entries = Array.from(map.entries()).sort((a,b)=>{
      const da = parseDateString(a[0]) || new Date(0);
      const db = parseDateString(b[0]) || new Date(0);
      return da - db;
    });
    return entries.map(([title, items]) => ({ title, data: items }));
  }, [tasks]);

  const todayTasks = useMemo(
    () => tasks.filter(task => task.dateStr === todayString),
    [tasks, todayString]
  );

  function addTask(){
    const d = parseDateString(dateText);
    if(!text.trim()){ Alert.alert('Erro','Digite a tarefa.'); return; }
    if(!d){ Alert.alert('Erro','Data inválida. Use dd/mm/aaaa'); return; }
    const newTask = { id: String(Date.now()), text: text.trim(), dateStr: formatDate(d) };
    setTasks(prev => [...prev, newTask]);
    setText('');
    setDateText('');
    Keyboard.dismiss();
  }

  function confirmDelete(id){
    Alert.alert('Confirmação','Deseja excluir esta tarefa?',[
      { text: 'Não' },
      { text: 'Sim', onPress: ()=> setTasks(prev => prev.filter(t => t.id !== id)) }
    ]);
  }

  const renderItem = ({ item }) => (
    <TouchableOpacity style={styles.item} onPress={() => confirmDelete(item.id)}>
      <Text style={styles.itemText}>{item.text}</Text>
    </TouchableOpacity>
  );

  const renderSectionHeader = ({ section: { title } }) => (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionHeaderText}>{title}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.todayCard}>
        <Text style={styles.todayLabel}>Hoje</Text>
        <Text style={styles.todayDate}>{todayString}</Text>
        <Text style={styles.todayMessage}>
          {todayTasks.length > 0
            ? `Você tem ${todayTasks.length} tarefa${todayTasks.length > 1 ? 's' : ''} para hoje.`
            : 'Não há tarefa cadastrada para hoje.'}
        </Text>
      </View>

      <View style={styles.form}>
        <TextInput
          placeholder="Digite a tarefa"
          placeholderTextColor="#666"
          value={text}
          onChangeText={setText}
          style={styles.input}
        />
        <TextInput
          placeholder="Data (ex: 10/05/2026)"
          placeholderTextColor="#666"
          value={dateText}
          onChangeText={setDateText}
          style={styles.input}
        />
        <TouchableOpacity style={styles.addButton} onPress={addTask}>
          <Text style={styles.addButtonText}>Adicionar</Text>
        </TouchableOpacity>
      </View>

      <SectionList
        sections={sections}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        renderSectionHeader={renderSectionHeader}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<Text style={styles.emptyText}>Não há tarefa cadastrada.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#0f172a' },
  todayCard: {
    backgroundColor: '#111827',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#1f2937',
  },
  todayLabel: {
    color: '#34d399',
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  todayDate: {
    color: '#f8fafc',
    fontSize: 22,
    fontWeight: '800',
    marginTop: 2,
  },
  todayMessage: {
    color: '#cbd5e1',
    marginTop: 6,
    fontSize: 14,
    lineHeight: 20,
  },
  form: { marginBottom: 12, alignItems: 'center' },
  input: {
    width: '90%',
    backgroundColor: '#f8fafc',
    padding: 10,
    borderRadius: 6,
    marginTop: 8,
    color: '#1f2937',
    borderWidth: 1,
    borderColor: '#cbd5e1',
  },
  addButton: {
    marginTop: 12,
    backgroundColor: '#10b981',
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: 6,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  addButtonText: { color: '#fff', fontWeight: '700' },
  list: { paddingBottom: 24 },
  emptyText: {
    color: '#e2e8f0',
    textAlign: 'center',
    marginTop: 16,
    fontStyle: 'italic',
  },
  sectionHeader: {
    backgroundColor: '#1f2937',
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 6,
    marginTop: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#34d399',
  },
  sectionHeaderText: { fontWeight: '700', color: '#e2e8f0' },
  item: {
    backgroundColor: '#e2e8f0',
    padding: 12,
    borderRadius: 6,
    marginTop: 8,
  },
  itemText: { color: '#0f172a', fontWeight: '600' },
});
