import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BarChart3, Users, DollarSign, TrendingUp, Activity, Target } from 'lucide-react-native';
import { useAuth } from '@/contexts/AuthContext';
import { colors } from '@/constants/colors';
import { AdminMetrics } from '@/types';

const { width } = Dimensions.get('window');

const MOCK_METRICS: AdminMetrics = {
  totalMembers: 45,
  membershipGrowth: 12.5,
  totalDonations: 125000,
  totalActivities: 28,
  peopleServed: 350,
  totalParticipants: 180,
  registeredMembers: 38,
  nonRegisteredMembers: 7,
};

const FY_DATA = [
  { month: 'Jul', donations: 8000, activities: 3, participants: 25 },
  { month: 'Aug', donations: 12000, activities: 4, participants: 30 },
  { month: 'Sep', donations: 9500, activities: 2, participants: 18 },
  { month: 'Oct', donations: 15000, activities: 5, participants: 35 },
  { month: 'Nov', donations: 18000, activities: 6, participants: 28 },
  { month: 'Dec', donations: 22000, activities: 4, participants: 22 },
  { month: 'Jan', donations: 20500, activities: 4, participants: 22 },
];

export default function AdminDashboardScreen() {
  const { user } = useAuth();

  const maxDonations = Math.max(...FY_DATA.map(d => d.donations));
  const maxParticipants = Math.max(...FY_DATA.map(d => d.participants));

  return (
    <LinearGradient
      colors={[colors.primary, colors.secondary]}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Admin Dashboard</Text>
          <Text style={styles.headerSubtitle}>
            {user?.firstName} • {user?.role?.toUpperCase()}
          </Text>
        </View>
        <View style={styles.fyBadge}>
          <Text style={styles.fyText}>FY 2025/26</Text>
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.metricsGrid}>
          <View style={[styles.metricCard, { backgroundColor: '#4DABF7' }]}>
            <Users size={28} color={colors.white} />
            <Text style={styles.metricValue}>{MOCK_METRICS.totalMembers}</Text>
            <Text style={styles.metricLabel}>Total Members</Text>
            <View style={styles.growthBadge}>
              <TrendingUp size={12} color="#51CF66" />
              <Text style={styles.growthText}>+{MOCK_METRICS.membershipGrowth}%</Text>
            </View>
          </View>

          <View style={[styles.metricCard, { backgroundColor: '#51CF66' }]}>
            <DollarSign size={28} color={colors.white} />
            <Text style={styles.metricValue}>
              {(MOCK_METRICS.totalDonations / 1000).toFixed(0)}K
            </Text>
            <Text style={styles.metricLabel}>Total Donations</Text>
            <Text style={styles.metricUnit}>MWK</Text>
          </View>

          <View style={[styles.metricCard, { backgroundColor: '#FF922B' }]}>
            <Activity size={28} color={colors.white} />
            <Text style={styles.metricValue}>{MOCK_METRICS.totalActivities}</Text>
            <Text style={styles.metricLabel}>Activities</Text>
          </View>

          <View style={[styles.metricCard, { backgroundColor: '#FF6B6B' }]}>
            <Target size={28} color={colors.white} />
            <Text style={styles.metricValue}>{MOCK_METRICS.peopleServed}</Text>
            <Text style={styles.metricLabel}>People Served</Text>
          </View>

          <View style={[styles.metricCard, { backgroundColor: '#CC5DE8' }]}>
            <Users size={28} color={colors.white} />
            <Text style={styles.metricValue}>{MOCK_METRICS.totalParticipants}</Text>
            <Text style={styles.metricLabel}>Participants</Text>
          </View>

          <View style={[styles.metricCard, { backgroundColor: '#FFD43B' }]}>
            <BarChart3 size={28} color={colors.white} />
            <Text style={styles.metricValue}>
              {Math.round((MOCK_METRICS.registeredMembers / MOCK_METRICS.totalMembers) * 100)}%
            </Text>
            <Text style={styles.metricLabel}>Registered</Text>
          </View>
        </View>

        <View style={styles.membershipCard}>
          <Text style={styles.cardTitle}>Membership Status</Text>
          <View style={styles.membershipStats}>
            <View style={styles.membershipStat}>
              <View style={[styles.statusDot, { backgroundColor: '#51CF66' }]} />
              <View>
                <Text style={styles.statusValue}>{MOCK_METRICS.registeredMembers}</Text>
                <Text style={styles.statusLabel}>Registered</Text>
              </View>
            </View>
            <View style={styles.membershipStat}>
              <View style={[styles.statusDot, { backgroundColor: '#FF6B6B' }]} />
              <View>
                <Text style={styles.statusValue}>{MOCK_METRICS.nonRegisteredMembers}</Text>
                <Text style={styles.statusLabel}>Not Registered</Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.chartCard}>
          <Text style={styles.chartTitle}>Donation Trends</Text>
          <Text style={styles.chartSubtitle}>Financial Year 2025/26</Text>

          <View style={styles.chart}>
            {FY_DATA.map((data, index) => {
              const barHeight = (data.donations / maxDonations) * 140;
              
              return (
                <View key={index} style={styles.barContainer}>
                  <View style={styles.barWrapper}>
                    <View
                      style={[
                        styles.bar,
                        {
                          height: barHeight,
                          backgroundColor: colors.secondary,
                        },
                      ]}
                    />
                  </View>
                  <Text style={styles.barLabel}>{data.month}</Text>
                </View>
              );
            })}
          </View>
        </View>

        <View style={styles.chartCard}>
          <Text style={styles.chartTitle}>Participant Growth</Text>
          <Text style={styles.chartSubtitle}>Monthly participation trends</Text>

          <View style={styles.chart}>
            {FY_DATA.map((data, index) => {
              const barHeight = (data.participants / maxParticipants) * 140;
              
              return (
                <View key={index} style={styles.barContainer}>
                  <View style={styles.barWrapper}>
                    <View
                      style={[
                        styles.bar,
                        {
                          height: barHeight,
                          backgroundColor: colors.primary,
                        },
                      ]}
                    />
                  </View>
                  <Text style={styles.barLabel}>{data.month}</Text>
                </View>
              );
            })}
          </View>
        </View>

        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>Quick Summary</Text>
          
          <View style={styles.summaryItem}>
            <Text style={styles.summaryLabel}>Average Donation per Event</Text>
            <Text style={styles.summaryValue}>
              MWK {Math.round(MOCK_METRICS.totalDonations / MOCK_METRICS.totalActivities)}
            </Text>
          </View>

          <View style={styles.summaryItem}>
            <Text style={styles.summaryLabel}>Average Participants per Event</Text>
            <Text style={styles.summaryValue}>
              {Math.round(MOCK_METRICS.totalParticipants / MOCK_METRICS.totalActivities)}
            </Text>
          </View>

          <View style={styles.summaryItem}>
            <Text style={styles.summaryLabel}>People Served per Activity</Text>
            <Text style={styles.summaryValue}>
              {Math.round(MOCK_METRICS.peopleServed / MOCK_METRICS.totalActivities)}
            </Text>
          </View>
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
  fyBadge: {
    backgroundColor: colors.white,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  fyText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.secondary,
  },
  content: {
    flex: 1,
    backgroundColor: colors.background,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingTop: 20,
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 20,
  },
  metricCard: {
    width: (width - 56) / 2,
    borderRadius: 16,
    padding: 20,
  },
  metricValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.white,
    marginTop: 12,
    marginBottom: 4,
  },
  metricLabel: {
    fontSize: 13,
    color: colors.white,
    opacity: 0.9,
  },
  metricUnit: {
    fontSize: 11,
    color: colors.white,
    opacity: 0.8,
    marginTop: 2,
  },
  growthBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    marginTop: 8,
    gap: 4,
  },
  growthText: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.white,
  },
  membershipCard: {
    backgroundColor: colors.white,
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.black,
    marginBottom: 16,
  },
  membershipStats: {
    flexDirection: 'row',
    gap: 24,
  },
  membershipStat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  statusDot: {
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  statusValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.black,
  },
  statusLabel: {
    fontSize: 12,
    color: colors.gray,
  },
  chartCard: {
    backgroundColor: colors.white,
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },
  chartTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.black,
    marginBottom: 4,
  },
  chartSubtitle: {
    fontSize: 12,
    color: colors.gray,
    marginBottom: 20,
  },
  chart: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 160,
  },
  barContainer: {
    flex: 1,
    alignItems: 'center',
  },
  barWrapper: {
    height: 140,
    justifyContent: 'flex-end',
    marginBottom: 8,
  },
  bar: {
    width: 20,
    borderRadius: 4,
  },
  barLabel: {
    fontSize: 9,
    color: colors.gray,
  },
  summaryCard: {
    backgroundColor: colors.white,
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.black,
    marginBottom: 16,
  },
  summaryItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.lightGray,
  },
  summaryLabel: {
    fontSize: 14,
    color: colors.gray,
  },
  summaryValue: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.black,
  },
});
