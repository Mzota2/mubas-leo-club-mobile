import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Calendar, Plus, Edit, Trash2, Search, MapPin, Users, Image as ImageIcon } from 'lucide-react-native';
import { colors } from '@/constants/colors';
import { Event } from '@/types';
import { useAuth } from '@/contexts/AuthContext';

const MOCK_EVENTS: Event[] = [
  {
    id: '1',
    title: 'Changeover BBQ Party',
    description: 'Annual changeover celebration',
    date: '2024-06-25',
    location: 'MUBAS Campus',
    category: 'social',
    imageUrl: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&q=80',
    participants: ['user1', 'user2'],
    maxParticipants: 50,
    createdBy: 'admin1',
    createdAt: '2024-06-01',
  },
  {
    id: '2',
    title: 'Blood Donation Drive',
    description: 'Community blood donation event',
    date: '2024-06-14',
    location: 'MUBAS Health Center',
    category: 'health',
    imageUrl: 'https://images.unsplash.com/photo-1615461066159-fea0960485d5?w=400&q=80',
    participants: ['user1'],
    maxParticipants: 100,
    createdBy: 'admin1',
    createdAt: '2024-06-01',
  },
];

const CATEGORIES: Event['category'][] = ['health', 'environment', 'community', 'meeting', 'fundraising', 'social'];

export default function AdminEventsScreen() {
  const { user } = useAuth();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [events, setEvents] = useState(MOCK_EVENTS);

  const filteredEvents = events.filter((event) =>
    event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    event.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCreateEvent = () => {
    // Navigate to create event screen (to be implemented)
    Alert.alert('Create Event', 'Event creation form will be implemented');
  };

  const handleEditEvent = (eventId: string) => {
    Alert.alert('Edit Event', `Edit event ${eventId}`);
  };

  const handleDeleteEvent = (eventId: string) => {
    Alert.alert(
      'Delete Event',
      'Are you sure you want to delete this event?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            setEvents(events.filter((e) => e.id !== eventId));
          },
        },
      ]
    );
  };

  const getCategoryColor = (category: Event['category']) => {
    const colors: Record<Event['category'], string> = {
      health: '#FF6B6B',
      environment: '#51CF66',
      community: '#4DABF7',
      meeting: '#FFD43B',
      fundraising: '#CC5DE8',
      social: '#FF922B',
    };
    return colors[category] || '#666';
  };

  return (
    <LinearGradient
      colors={[colors.primary, colors.secondary]}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Manage Events</Text>
          <Text style={styles.headerSubtitle}>
            {user?.firstName} • Admin
          </Text>
        </View>
        <TouchableOpacity
          style={styles.addButton}
          onPress={handleCreateEvent}
        >
          <Plus size={24} color={colors.white} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.searchContainer}>
          <Search size={20} color={colors.gray} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search events..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor={colors.gray}
          />
        </View>

        <View style={styles.eventsList}>
          {filteredEvents.map((event) => (
            <View key={event.id} style={styles.eventCard}>
              <View style={styles.eventHeader}>
                <View style={styles.eventInfo}>
                  <Text style={styles.eventTitle}>{event.title}</Text>
                  <View style={styles.eventMeta}>
                    <View style={[styles.categoryBadge, { backgroundColor: getCategoryColor(event.category) }]}>
                      <Text style={styles.categoryText}>
                        {event.category.charAt(0).toUpperCase() + event.category.slice(1)}
                      </Text>
                    </View>
                    <View style={styles.metaItem}>
                      <Calendar size={14} color={colors.gray} />
                      <Text style={styles.metaText}>
                        {new Date(event.date).toLocaleDateString()}
                      </Text>
                    </View>
                  </View>
                </View>
                <View style={styles.eventActions}>
                  <TouchableOpacity
                    style={styles.actionButton}
                    onPress={() => handleEditEvent(event.id)}
                  >
                    <Edit size={18} color={colors.secondary} />
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.actionButton, styles.deleteButton]}
                    onPress={() => handleDeleteEvent(event.id)}
                  >
                    <Trash2 size={18} color="#FF6B6B" />
                  </TouchableOpacity>
                </View>
              </View>

              <Text style={styles.eventDescription}>{event.description}</Text>

              <View style={styles.eventDetails}>
                <View style={styles.detailItem}>
                  <MapPin size={16} color={colors.gray} />
                  <Text style={styles.detailText}>{event.location}</Text>
                </View>
                <View style={styles.detailItem}>
                  <Users size={16} color={colors.gray} />
                  <Text style={styles.detailText}>
                    {event.participants.length}
                    {event.maxParticipants ? ` / ${event.maxParticipants}` : ''} participants
                  </Text>
                </View>
              </View>
            </View>
          ))}

          {filteredEvents.length === 0 && (
            <View style={styles.emptyState}>
              <Calendar size={48} color={colors.gray} />
              <Text style={styles.emptyText}>No events found</Text>
            </View>
          )}
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.white,
  },
  headerSubtitle: {
    fontSize: 12,
    color: colors.white,
    opacity: 0.9,
    marginTop: 4,
  },
  addButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    backgroundColor: colors.background,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingTop: 20,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginHorizontal: 20,
    marginBottom: 20,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: colors.black,
  },
  eventsList: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  eventCard: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  eventHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  eventInfo: {
    flex: 1,
  },
  eventTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.black,
    marginBottom: 8,
  },
  eventMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  categoryBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  categoryText: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.white,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: 12,
    color: colors.gray,
  },
  eventActions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteButton: {
    backgroundColor: '#FFE5E5',
  },
  eventDescription: {
    fontSize: 14,
    color: colors.gray,
    marginBottom: 12,
    lineHeight: 20,
  },
  eventDetails: {
    gap: 8,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  detailText: {
    fontSize: 13,
    color: colors.gray,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 16,
    color: colors.gray,
    marginTop: 12,
  },
});

