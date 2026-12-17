import React, { useState } from 'react';
import {
  SafeAreaView, View, Text, TextInput, ScrollView, TouchableOpacity,
  ImageBackground, Image, StatusBar, StyleSheet, Alert
} from 'react-native';

const categories = [
  { icon: '🛕', title: 'Temples nearby you', subtitle: 'Darshan & Aarti times', badge: 'Popular', color: '#D99A36' },
  { icon: '🍲', title: 'Food places nearby you', subtitle: 'Bhandaras & Restaurants', badge: 'Verified', color: '#C99B42' },
  { icon: '🏨', title: 'Hotels nearby you', subtitle: 'Dharamshalas & Stays', badge: 'Available', color: '#D99A36' },
  { icon: '🏥', title: 'Medicals nearby you', subtitle: 'Clinics & First Aid camps', badge: '24/7 Open', color: '#D85D3D' },
  { icon: '🚌', title: 'Transports nearby you', subtitle: 'Shuttles, autos & routes', badge: 'Active', color: '#D99A36' },
];

export default function App() {
  const [query, setQuery] = useState('');
  const [tab, setTab] = useState('Home');

  const openCategory = (title) => Alert.alert(title, 'This is a demo preview. Live listings and services can be connected in the next development phase.');
  const tabs = [{icon:'⌂',name:'Home'}, {icon:'⌖',name:'Map'}, {icon:'♧',name:'Emergency'}, {icon:'♙',name:'Profile'}];

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFF9EC" />
      <View style={styles.header}>
        <View style={styles.brandRow}>
          <View>
            <Text style={styles.brand}>MAHAKUMBH</Text>
            <Text style={styles.year}>2028 🪷</Text>
          </View>
          <Text style={styles.location}>⌖  Ujjain, Shipra Ghats</Text>
        </View>
        <View style={styles.search}>
          <Text style={styles.searchIcon}>⌕</Text>
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search temples, ghats, food, hotels..."
            placeholderTextColor="#8D887E"
            style={styles.searchInput}
          />
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        {categories.filter(c => (c.title + ' ' + c.subtitle).toLowerCase().includes(query.toLowerCase())).map((item) => (
          <TouchableOpacity key={item.title} activeOpacity={0.82} style={styles.card} onPress={() => openCategory(item.title)}>
            <View style={styles.iconBox}><Text style={styles.categoryIcon}>{item.icon}</Text></View>
            <View style={styles.cardText}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
            </View>
            <View style={[styles.badge, {backgroundColor:item.color}]}>
              <Text style={styles.badgeText}>{item.badge}</Text>
            </View>
            <Text style={styles.chevron}>›</Text>
          </TouchableOpacity>
        ))}
        {query.length > 0 && categories.filter(c => (c.title + ' ' + c.subtitle).toLowerCase().includes(query.toLowerCase())).length === 0 &&
          <Text style={styles.empty}>No matching demo categories.</Text>}
        <View style={styles.note}>
          <Text style={styles.noteTitle}>The Sacred Gathering</Text>
          <Text style={styles.noteBody}>A concept preview for visitors to Mahakumbh 2028 in Ujjain.</Text>
        </View>
      </ScrollView>

      <View style={styles.bottom}>
        {tabs.map(t => (
          <TouchableOpacity key={t.name} style={styles.tab} onPress={() => {
            setTab(t.name);
            if (t.name !== 'Home') Alert.alert(t.name, 'This section is part of the app concept preview.');
          }}>
            <Text style={[styles.tabIcon, tab === t.name && styles.active]}>{t.icon}</Text>
            <Text style={[styles.tabLabel, tab === t.name && styles.active]}>{t.name}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:{flex:1,backgroundColor:'#FFF9EC'},
  header:{backgroundColor:'#FFF5DF',paddingHorizontal:20,paddingTop:12,paddingBottom:18,borderBottomWidth:1,borderBottomColor:'#E8D9B8'},
  brandRow:{flexDirection:'row',justifyContent:'space-between',alignItems:'center',marginBottom:18},
  brand:{fontSize:19,fontWeight:'800',letterSpacing:1.1,color:'#68421D'},
  year:{fontSize:21,fontWeight:'800',color:'#B98232',marginTop:1},
  location:{fontSize:12,color:'#765A37',fontWeight:'600'},
  search:{height:52,backgroundColor:'#FFFFFF',borderRadius:13,borderWidth:1,borderColor:'#E1D4B8',flexDirection:'row',alignItems:'center',paddingHorizontal:13},
  searchIcon:{fontSize:28,color:'#8B8171',marginRight:8},
  searchInput:{flex:1,fontSize:14,color:'#332A20'},
  content:{paddingHorizontal:17,paddingTop:20,paddingBottom:24},
  card:{minHeight:91,backgroundColor:'#FFFFFF',borderRadius:17,borderWidth:1.3,borderColor:'#D8BD88',marginBottom:14,paddingHorizontal:13,flexDirection:'row',alignItems:'center',shadowColor:'#7D5B2B',shadowOpacity:0.10,shadowRadius:5,shadowOffset:{width:0,height:3},elevation:2},
  iconBox:{width:48,height:48,borderRadius:13,backgroundColor:'#FFF2D7',alignItems:'center',justifyContent:'center',marginRight:10},
  categoryIcon:{fontSize:27},
  cardText:{flex:1},
  cardTitle:{fontSize:14,fontWeight:'700',color:'#201B15'},
  cardSubtitle:{fontSize:12,color:'#71695F',marginTop:5},
  badge:{paddingHorizontal:10,paddingVertical:6,borderRadius:18,marginLeft:5},
  badgeText:{fontSize:10,color:'#FFFFFF',fontWeight:'700'},
  chevron:{fontSize:27,color:'#B6A98E',marginLeft:8},
  empty:{textAlign:'center',color:'#766B5D',marginTop:30},
  note:{marginTop:5,backgroundColor:'#F8EED9',borderRadius:14,padding:16},
  noteTitle:{fontSize:15,fontWeight:'700',color:'#805B2A'},
  noteBody:{fontSize:12,color:'#786B59',marginTop:5,lineHeight:18},
  bottom:{height:68,backgroundColor:'#FFFFFF',borderTopWidth:1,borderTopColor:'#E9E0D0',flexDirection:'row',justifyContent:'space-around',alignItems:'center'},
  tab:{flex:1,alignItems:'center',justifyContent:'center'},
  tabIcon:{fontSize:24,color:'#77736D'},
  tabLabel:{fontSize:10,color:'#77736D',marginTop:2},
  active:{color:'#C18A32',fontWeight:'800'}
});