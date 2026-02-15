import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Image } from 'expo-image';
import { Search, Heart, Leaf, Users as UsersIcon, Building, DollarSign, PartyPopper } from 'lucide-react-native';
import Card from '@/components/Card';
import { colors } from '@/constants/colors';

const CATEGORIES = [
  { id: 'health', name: 'Health Causes', icon: Heart, color: colors.categoryHealth },
  { id: 'environment', name: 'Environment Causes', icon: Leaf, color: colors.categoryEnvironment },
  { id: 'community', name: 'General Community Service', icon: UsersIcon, color: colors.categoryCommunity },
  { id: 'meeting', name: 'General Meeting', icon: Building, color: colors.categoryMeeting },
  { id: 'fundraising', name: 'Fundraising', icon: DollarSign, color: colors.categoryFundraising },
  { id: 'social', name: 'Social Activities', icon: PartyPopper, color: colors.categorySocial },
];

const MOCK_EVENTS = [
  {
    id: '1',
    title: 'Changeover BBQ Party',
    imageUrl: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&q=80',
    date: 'June 25',
    category: 'social',
  },
  {
    id: '2',
    title: 'Blood Donation Drive',
    imageUrl: 'https://images.unsplash.com/photo-1615461066159-fea0960485d5?w=400&q=80',
    date: 'June 14',
    category: 'health',
  },
  {
    id: '3',
    title: 'Clean MUBAS',
    imageUrl: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=400&q=80',
    date: 'June 18',
    category: 'environment',
  },
];

export default function EventsScreen() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[colors.primary, colors.secondary]}
        style={styles.header}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.headerContent}>
          <View style={styles.searchContainer}>
            <Search size={20} color={colors.gray} />
            <TextInput
              style={styles.searchInput}
              placeholder="What do you want to know ?"
              placeholderTextColor={colors.gray}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
        </View>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Upcoming Events</Text>
            <TouchableOpacity>
              <Text style={styles.viewAllText}>View all</Text>
            </TouchableOpacity>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.eventsScroll}>
            {MOCK_EVENTS.map((event) => (
              <Card key={event.id} style={styles.eventCard}>
                <Image
                  source={{ uri: event.imageUrl }}
                  style={styles.eventImage}
                  contentFit="cover"
                />
              </Card>
            ))}
          </ScrollView>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Categories</Text>
          <View style={styles.categoriesGrid}>
            {CATEGORIES.map((category) => {
              const IconComponent = category.icon;
              return (
                <TouchableOpacity
                  key={category.id}
                  style={[styles.categoryCard, { backgroundColor: category.color }]}
                >
                  <IconComponent size={32} color={colors.white} />
                  <Text style={styles.categoryName}>{category.name}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 24,
  },
  headerContent: {
    gap: 16,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: colors.black,
  },
  content: {
    flex: 1,
  },
  section: {
    paddingHorizontal: 24,
    paddingVertical: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.black,
  },
  viewAllText: {
    fontSize: 14,
    color: colors.secondary,
    fontWeight: '600',
  },
  eventsScroll: {
    marginHorizontal: -24,
    paddingHorizontal: 24,
  },
  eventCard: {
    width: 280,
    marginRight: 16,
    padding: 0,
    overflow: 'hidden',
  },
  eventImage: {
    width: '100%',
    height: 160,
    borderRadius: 16,
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  categoryCard: {
    width: '48%',
    aspectRatio: 1.2,
    borderRadius: 16,
    padding: 16,
    justifyContent: 'space-between',
  },
  categoryName: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.white,
  },
});
