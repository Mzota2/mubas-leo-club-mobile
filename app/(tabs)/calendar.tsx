import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Calendar as CalendarIcon, MapPin, Users, CheckCircle } from 'lucide-react-native';
import { colors } from '@/constants/colors';
import { Event } from '@/types';

const { width } = Dimensions.get('window');
const DAY_WIDTH = (width - 48) / 7;

const MOCK_EVENTS: Event[] = [
  {
    id: '1',
    title: 'Blood Donation Drive',
    description: 'Annual blood donation event',
    date: '2026-01-15',
    location: 'MUBAS Main Campus',
    category: 'health',
    imageUrl: '',
    participants: ['user1', 'user2'],
    createdBy: 'admin',
    createdAt: '2026-01-01',
  },
  {
    id: '2',
    title: 'Community Clean Up',
    description: 'Environmental cleanup',
    date: '2026-01-20',
    location: 'Sanjika Area',
    category: 'environment',
    imageUrl: '',
    participants: [],
    createdBy: 'admin',
    createdAt: '2026-01-01',
  },
  {
    id: '3',
    title: 'Monthly Meeting',
    description: 'Club monthly meeting',
    date: '2026-01-25',
    location: 'Conference Room',
    category: 'meeting',
    imageUrl: '',
    participants: ['user1'],
    createdBy: 'admin',
    createdAt: '2026-01-01',
  },
];

export default function CalendarScreen() {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [currentMonth, setCurrentMonth] = useState<Date>(new Date());

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days: (number | null)[] = [];
    
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }

    return days;
  };

  const getEventsForDate = (date: Date) => {
    const dateStr = date.toISOString().split('T')[0];
    return MOCK_EVENTS.filter(event => event.date === dateStr);
  };

  const hasEventOnDate = (day: number) => {
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    const dateStr = date.toISOString().split('T')[0];
    return MOCK_EVENTS.some(event => event.date === dateStr);
  };

  const isToday = (day: number) => {
    const today = new Date();
    return (
      day === today.getDate() &&
      currentMonth.getMonth() === today.getMonth() &&
      currentMonth.getFullYear() === today.getFullYear()
    );
  };

  const isSelected = (day: number) => {
    return (
      day === selectedDate.getDate() &&
      currentMonth.getMonth() === selectedDate.getMonth() &&
      currentMonth.getFullYear() === selectedDate.getFullYear()
    );
  };

  const handleDayPress = (day: number) => {
    const newDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    setSelectedDate(newDate);
  };

  const changeMonth = (direction: 'prev' | 'next') => {
    const newMonth = new Date(currentMonth);
    if (direction === 'prev') {
      newMonth.setMonth(newMonth.getMonth() - 1);
    } else {
      newMonth.setMonth(newMonth.getMonth() + 1);
    }
    setCurrentMonth(newMonth);
  };

  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'];

  const days = getDaysInMonth(currentMonth);
  const eventsForSelectedDate = getEventsForDate(selectedDate);

  const getCategoryColor = (category: string) => {
    const categoryColors: Record<string, string> = {
      health: '#FF6B6B',
      environment: '#51CF66',
      community: '#4DABF7',
      meeting: '#FFD43B',
      fundraising: '#FF922B',
      social: '#CC5DE8',
    };
    return categoryColors[category] || colors.secondary;
  };

  return (
    <LinearGradient
      colors={[colors.primary, colors.secondary]}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <View style={styles.header}>
        <CalendarIcon size={28} color={colors.white} />
        <Text style={styles.headerTitle}>Calendar</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.calendarCard}>
          <View style={styles.calendarHeader}>
            <TouchableOpacity onPress={() => changeMonth('prev')}>
              <Text style={styles.navButton}>←</Text>
            </TouchableOpacity>
            <Text style={styles.monthYear}>
              {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
            </Text>
            <TouchableOpacity onPress={() => changeMonth('next')}>
              <Text style={styles.navButton}>→</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.weekDays}>
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, index) => (
              <View key={index} style={styles.weekDay}>
                <Text style={styles.weekDayText}>{day}</Text>
              </View>
            ))}
          </View>

          <View style={styles.daysGrid}>
            {days.map((day, index) => {
              if (day === null) {
                return <View key={`empty-${index}`} style={styles.dayCell} />;
              }

              const hasEvent = hasEventOnDate(day);
              const today = isToday(day);
              const selected = isSelected(day);

              return (
                <TouchableOpacity
                  key={day}
                  style={[
                    styles.dayCell,
                    today && styles.todayCell,
                    selected && styles.selectedCell,
                  ]}
                  onPress={() => handleDayPress(day)}
                >
                  <Text
                    style={[
                      styles.dayText,
                      (today || selected) && styles.dayTextActive,
                    ]}
                  >
                    {day}
                  </Text>
                  {hasEvent && (
                    <View style={[styles.eventDot, selected && styles.eventDotActive]} />
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        <View style={styles.eventsSection}>
          <Text style={styles.eventsSectionTitle}>
            Events for {selectedDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
          </Text>
          
          {eventsForSelectedDate.length === 0 ? (
            <View style={styles.noEvents}>
              <Text style={styles.noEventsText}>No events scheduled</Text>
            </View>
          ) : (
            eventsForSelectedDate.map((event) => (
              <View key={event.id} style={styles.eventCard}>
                <View
                  style={[
                    styles.eventIndicator,
                    { backgroundColor: getCategoryColor(event.category) },
                  ]}
                />
                <View style={styles.eventContent}>
                  <Text style={styles.eventTitle}>{event.title}</Text>
                  <Text style={styles.eventDescription}>{event.description}</Text>
                  
                  <View style={styles.eventDetails}>
                    <View style={styles.eventDetail}>
                      <MapPin size={14} color={colors.gray} />
                      <Text style={styles.eventDetailText}>{event.location}</Text>
                    </View>
                    <View style={styles.eventDetail}>
                      <Users size={14} color={colors.gray} />
                      <Text style={styles.eventDetailText}>
                        {event.participants.length} attending
                      </Text>
                    </View>
                  </View>

                  <TouchableOpacity style={styles.attendButton}>
                    <CheckCircle size={18} color={colors.white} />
                    <Text style={styles.attendButtonText}>Mark Attendance</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))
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
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 20,
    gap: 12,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.white,
  },
  content: {
    flex: 1,
    backgroundColor: colors.background,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingTop: 20,
  },
  calendarCard: {
    backgroundColor: colors.white,
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },
  calendarHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  navButton: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.secondary,
    paddingHorizontal: 12,
  },
  monthYear: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.black,
  },
  weekDays: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  weekDay: {
    width: DAY_WIDTH,
    alignItems: 'center',
  },
  weekDayText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.gray,
  },
  daysGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  dayCell: {
    width: DAY_WIDTH,
    height: DAY_WIDTH,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  todayCell: {
    backgroundColor: colors.background,
    borderRadius: DAY_WIDTH / 2,
  },
  selectedCell: {
    backgroundColor: colors.secondary,
    borderRadius: DAY_WIDTH / 2,
  },
  dayText: {
    fontSize: 14,
    color: colors.black,
  },
  dayTextActive: {
    color: colors.white,
    fontWeight: '600',
  },
  eventDot: {
    position: 'absolute',
    bottom: 6,
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.secondary,
  },
  eventDotActive: {
    backgroundColor: colors.primary,
  },
  eventsSection: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  eventsSectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.black,
    marginBottom: 12,
  },
  noEvents: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 40,
    alignItems: 'center',
  },
  noEventsText: {
    fontSize: 14,
    color: colors.gray,
  },
  eventCard: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
  },
  eventIndicator: {
    width: 4,
    borderRadius: 2,
    marginRight: 12,
  },
  eventContent: {
    flex: 1,
  },
  eventTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.black,
    marginBottom: 4,
  },
  eventDescription: {
    fontSize: 14,
    color: colors.gray,
    marginBottom: 12,
  },
  eventDetails: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 12,
  },
  eventDetail: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  eventDetailText: {
    fontSize: 12,
    color: colors.gray,
  },
  attendButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.secondary,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    gap: 6,
  },
  attendButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.white,
  },
});
