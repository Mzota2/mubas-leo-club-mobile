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
import { Calendar, Plus, Edit, Trash2, Search, Clock, Users, FileText } from 'lucide-react-native';
import { colors } from '@/constants/colors';
import { useAuth } from '@/contexts/AuthContext';

interface Meeting {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  agenda: string[];
  attendees: string[];
  minutes?: string;
  createdBy: string;
  createdAt: string;
}

const MOCK_MEETINGS: Meeting[] = [
  {
    id: '1',
    title: 'Monthly Executive Meeting',
    description: 'Regular monthly meeting of the executive committee',
    date: '2024-06-15',
    time: '14:00',
    location: 'MUBAS Conference Room',
    agenda: ['Budget Review', 'Upcoming Events', 'Member Updates'],
    attendees: ['user1', 'user2', 'user3'],
    createdBy: 'admin1',
    createdAt: '2024-06-01',
  },
  {
    id: '2',
    title: 'Planning Committee Meeting',
    description: 'Discussion on upcoming fundraising events',
    date: '2024-06-20',
    time: '10:00',
    location: 'MUBAS Library',
    agenda: ['Event Planning', 'Volunteer Coordination'],
    attendees: ['user1', 'user2'],
    minutes: 'Discussed event logistics and volunteer assignments.',
    createdBy: 'admin1',
    createdAt: '2024-06-10',
  },
];

export default function AdminMeetingsScreen() {
  const { user } = useAuth();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [meetings, setMeetings] = useState(MOCK_MEETINGS);

  const filteredMeetings = meetings.filter((meeting) =>
    meeting.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    meeting.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCreateMeeting = () => {
    Alert.alert('Create Meeting', 'Meeting creation form will be implemented');
  };

  const handleEditMeeting = (meetingId: string) => {
    Alert.alert('Edit Meeting', `Edit meeting ${meetingId}`);
  };

  const handleDeleteMeeting = (meetingId: string) => {
    Alert.alert(
      'Delete Meeting',
      'Are you sure you want to delete this meeting?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            setMeetings(meetings.filter((m) => m.id !== meetingId));
          },
        },
      ]
    );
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
          <Text style={styles.headerTitle}>Manage Meetings</Text>
          <Text style={styles.headerSubtitle}>
            {user?.firstName} • Admin
          </Text>
        </View>
        <TouchableOpacity
          style={styles.addButton}
          onPress={handleCreateMeeting}
        >
          <Plus size={24} color={colors.white} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.searchContainer}>
          <Search size={20} color={colors.gray} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search meetings..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor={colors.gray}
          />
        </View>

        <View style={styles.meetingsList}>
          {filteredMeetings.map((meeting) => (
            <View key={meeting.id} style={styles.meetingCard}>
              <View style={styles.meetingHeader}>
                <View style={styles.meetingInfo}>
                  <Text style={styles.meetingTitle}>{meeting.title}</Text>
                  <View style={styles.meetingMeta}>
                    <View style={styles.metaItem}>
                      <Calendar size={14} color={colors.gray} />
                      <Text style={styles.metaText}>
                        {new Date(meeting.date).toLocaleDateString()}
                      </Text>
                    </View>
                    <View style={styles.metaItem}>
                      <Clock size={14} color={colors.gray} />
                      <Text style={styles.metaText}>{meeting.time}</Text>
                    </View>
                  </View>
                </View>
                <View style={styles.meetingActions}>
                  <TouchableOpacity
                    style={styles.actionButton}
                    onPress={() => handleEditMeeting(meeting.id)}
                  >
                    <Edit size={18} color={colors.secondary} />
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.actionButton, styles.deleteButton]}
                    onPress={() => handleDeleteMeeting(meeting.id)}
                  >
                    <Trash2 size={18} color="#FF6B6B" />
                  </TouchableOpacity>
                </View>
              </View>

              <Text style={styles.meetingDescription}>{meeting.description}</Text>

              <View style={styles.meetingDetails}>
                <View style={styles.detailItem}>
                  <FileText size={16} color={colors.gray} />
                  <Text style={styles.detailText}>{meeting.location}</Text>
                </View>
                <View style={styles.detailItem}>
                  <Users size={16} color={colors.gray} />
                  <Text style={styles.detailText}>
                    {meeting.attendees.length} attendees
                  </Text>
                </View>
              </View>

              {meeting.agenda.length > 0 && (
                <View style={styles.agendaSection}>
                  <Text style={styles.agendaTitle}>Agenda:</Text>
                  {meeting.agenda.map((item, index) => (
                    <Text key={index} style={styles.agendaItem}>
                      • {item}
                    </Text>
                  ))}
                </View>
              )}

              {meeting.minutes && (
                <View style={styles.minutesSection}>
                  <Text style={styles.minutesTitle}>Minutes:</Text>
                  <Text style={styles.minutesText}>{meeting.minutes}</Text>
                </View>
              )}
            </View>
          ))}

          {filteredMeetings.length === 0 && (
            <View style={styles.emptyState}>
              <Calendar size={48} color={colors.gray} />
              <Text style={styles.emptyText}>No meetings found</Text>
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
  meetingsList: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  meetingCard: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  meetingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  meetingInfo: {
    flex: 1,
  },
  meetingTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.black,
    marginBottom: 8,
  },
  meetingMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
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
  meetingActions: {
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
  meetingDescription: {
    fontSize: 14,
    color: colors.gray,
    marginBottom: 12,
    lineHeight: 20,
  },
  meetingDetails: {
    gap: 8,
    marginBottom: 12,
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
  agendaSection: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: colors.background,
  },
  agendaTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.black,
    marginBottom: 8,
  },
  agendaItem: {
    fontSize: 13,
    color: colors.gray,
    marginBottom: 4,
  },
  minutesSection: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: colors.background,
  },
  minutesTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.black,
    marginBottom: 8,
  },
  minutesText: {
    fontSize: 13,
    color: colors.gray,
    lineHeight: 20,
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

