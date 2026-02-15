import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Animated as RNAnimated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Image } from 'expo-image';
import { Bell, IdCard, Users, DollarSign, TrendingUp } from 'lucide-react-native';
import { useAuth } from '@/contexts/AuthContext';
import Card from '@/components/Card';
import { colors } from '@/constants/colors';
import { router } from 'expo-router';

const { width } = Dimensions.get('window');
const CAROUSEL_ITEM_WIDTH = width - 48;

const MOCK_EVENTS = [
  {
    id: '1',
    title: 'Blood Donation Drive',
    imageUrl: 'https://images.unsplash.com/photo-1615461066159-fea0960485d5?w=800&q=80',
    date: '2026-01-15',
  },
  {
    id: '2',
    title: 'Community Clean Up',
    imageUrl: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=800&q=80',
    date: '2026-01-20',
  },
  {
    id: '3',
    title: 'Fundraising Gala',
    imageUrl: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&q=80',
    date: '2026-01-25',
  },
];

export default function HomeScreen() {
  const { user } = useAuth();
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollX = useRef(new RNAnimated.Value(0)).current;

  const formatDate = () => {
    const date = new Date();
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    
    return {
      day: days[date.getDay()],
      date: date.getDate().toString().padStart(2, '0'),
      month: months[date.getMonth()],
      year: date.getFullYear().toString().slice(-2),
    };
  };

  const dateInfo = formatDate();

  return (
    <LinearGradient
      colors={[colors.primary, colors.secondary]}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
    >
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <View style={styles.profileImage}>
              <Text style={styles.profileInitial}>
                {user?.firstName?.[0] || 'L'}
              </Text>
            </View>
            <View>
              <Text style={styles.greeting}>Hello,</Text>
              <Text style={styles.userName}>{user?.firstName || 'Member'}</Text>
            </View>
          </View>

          <View style={styles.headerRight}>
            <View style={styles.idBadge}>
              <IdCard size={16} color={colors.white} />
              <Text style={styles.idText}>{user?.leoId || 'Leo-124537'}</Text>
            </View>
            <TouchableOpacity 
              style={styles.notificationButton}
              onPress={() => router.push('/(tabs)/notifications')}
            >
              <Bell size={24} color={colors.white} />
              <View style={styles.notificationBadge}>
                <Text style={styles.notificationCount}>10</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.carouselContainer}>
          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onScroll={RNAnimated.event(
              [{ nativeEvent: { contentOffset: { x: scrollX } } }],
              { useNativeDriver: false }
            )}
            scrollEventThrottle={16}
            onMomentumScrollEnd={(event) => {
              const index = Math.round(event.nativeEvent.contentOffset.x / CAROUSEL_ITEM_WIDTH);
              setCurrentIndex(index);
            }}
          >
            {MOCK_EVENTS.map((event) => (
              <View key={event.id} style={styles.carouselItem}>
                <Card style={styles.eventCard}>
                  <Image
                    source={{ uri: event.imageUrl }}
                    style={styles.eventImage}
                    contentFit="cover"
                  />
                </Card>
              </View>
            ))}
          </ScrollView>
          <View style={styles.pagination}>
            {MOCK_EVENTS.map((_, index) => (
              <View
                key={index}
                style={[
                  styles.paginationDot,
                  index === currentIndex && styles.paginationDotActive,
                ]}
              />
            ))}
          </View>
        </View>

        <View style={styles.quickLinksContainer}>
          <Text style={styles.sectionTitle}>QUICK LINKS</Text>
          <View style={styles.quickLinks}>
            <TouchableOpacity 
              style={[styles.quickLinkCard, { backgroundColor: colors.secondary }]}
              onPress={() => router.push('/(tabs)/profile')}
            >
              <IdCard size={32} color={colors.primary} />
              <Text style={styles.quickLinkText}>MY MEMBERSHIP</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.quickLinkCard, { backgroundColor: colors.primary }]}
              onPress={() => router.push('/(tabs)/donate')}
            >
              <DollarSign size={32} color={colors.secondary} />
              <Text style={styles.quickLinkText}>Donate</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.quickLinkCard, { backgroundColor: colors.secondary }]}
              onPress={() => router.push('/(tabs)/profile')}
            >
              <Users size={32} color={colors.primary} />
              <Text style={styles.quickLinkText}>MY CLUB</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.dateContainer}>
          <View style={styles.dateCard}>
            <Text style={styles.dateDay}>{dateInfo.day}</Text>
            <View style={styles.dateLarge}>
              <Text style={styles.dateMonth}>{dateInfo.month.toUpperCase()}</Text>
              <Text style={styles.dateNumber}>
                {dateInfo.date}.{dateInfo.year}
              </Text>
            </View>
            <View style={styles.dateActions}>
              {[0, 1, 2].map((_, i) => (
                <View
                  key={i}
                  style={[styles.dateDot, i === 0 && styles.dateDotActive]}
                />
              ))}
              <TouchableOpacity 
                style={styles.activityButton}
                onPress={() => router.push('/(tabs)/calendar')}
              >
                <Text style={styles.activityButtonText}>Activity List</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <TouchableOpacity 
          style={styles.insightsCard}
          onPress={() => router.push('/(tabs)/insights')}
        >
          <View style={styles.insightsIcon}>
            <TrendingUp size={24} color={colors.secondary} />
          </View>
          <Text style={styles.insightsText}>Club & Personal Insights</Text>
          <Text style={styles.insightsArrow}>→</Text>
        </TouchableOpacity>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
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
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  profileImage: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileInitial: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  greeting: {
    fontSize: 14,
    color: colors.white,
    opacity: 0.9,
  },
  userName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.white,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  idBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.secondary,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
  },
  idText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.white,
  },
  notificationButton: {
    position: 'relative',
  },
  notificationBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: colors.error,
    borderRadius: 10,
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notificationCount: {
    fontSize: 10,
    fontWeight: 'bold',
    color: colors.white,
  },
  carouselContainer: {
    marginVertical: 20,
  },
  carouselItem: {
    width: CAROUSEL_ITEM_WIDTH,
    marginHorizontal: 24,
  },
  eventCard: {
    padding: 0,
    overflow: 'hidden',
  },
  eventImage: {
    width: '100%',
    height: 200,
    borderRadius: 16,
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
    gap: 6,
  },
  paginationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.4)',
  },
  paginationDotActive: {
    backgroundColor: colors.white,
    width: 24,
  },
  quickLinksContainer: {
    paddingHorizontal: 24,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.white,
    marginBottom: 12,
    letterSpacing: 1,
  },
  quickLinks: {
    flexDirection: 'row',
    gap: 12,
  },
  quickLinkCard: {
    flex: 1,
    aspectRatio: 1,
    borderRadius: 16,
    padding: 16,
    justifyContent: 'space-between',
  },
  quickLinkText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.white,
    textAlign: 'center',
  },
  dateContainer: {
    paddingHorizontal: 24,
    marginBottom: 20,
  },
  dateCard: {
    backgroundColor: colors.secondaryDark,
    borderRadius: 16,
    padding: 20,
  },
  dateDay: {
    fontSize: 14,
    color: colors.white,
    marginBottom: 8,
  },
  dateLarge: {
    marginBottom: 16,
  },
  dateMonth: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.white,
    marginBottom: 4,
  },
  dateNumber: {
    fontSize: 48,
    fontWeight: 'bold',
    color: colors.white,
  },
  dateActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dateDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
  dateDotActive: {
    backgroundColor: colors.primary,
  },
  activityButton: {
    marginLeft: 'auto',
    backgroundColor: colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  activityButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.black,
  },
  insightsCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    marginHorizontal: 24,
    marginBottom: 40,
    padding: 20,
    borderRadius: 16,
    gap: 12,
  },
  insightsIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  insightsText: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: colors.secondary,
  },
  insightsArrow: {
    fontSize: 24,
    color: colors.primary,
  },
});
