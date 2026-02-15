import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { TrendingUp, Award, Heart, Calendar, Users, Target } from 'lucide-react-native';
import { colors } from '@/constants/colors';
import { Insights } from '@/types';

const { width } = Dimensions.get('window');

const MOCK_INSIGHTS: Insights = {
  totalDonations: 25000,
  totalActivities: 12,
  meetingsAttended: 8,
  eventsParticipated: 15,
  totalPoints: 340,
};

const MONTHLY_DATA = [
  { month: 'Jul', donations: 3000, activities: 2 },
  { month: 'Aug', donations: 4500, activities: 3 },
  { month: 'Sep', donations: 2800, activities: 1 },
  { month: 'Oct', donations: 5200, activities: 2 },
  { month: 'Nov', donations: 4000, activities: 2 },
  { month: 'Dec', donations: 5500, activities: 2 },
];

export default function InsightsScreen() {
  const maxDonations = Math.max(...MONTHLY_DATA.map(d => d.donations));

  return (
    <LinearGradient
      colors={[colors.primary, colors.secondary]}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <View style={styles.header}>
        <TrendingUp size={28} color={colors.white} />
        <Text style={styles.headerTitle}>Personal Insights</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.pointsCard}>
          <LinearGradient
            colors={[colors.secondary, colors.secondaryDark]}
            style={styles.pointsGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <Award size={32} color={colors.primary} />
            <Text style={styles.pointsValue}>{MOCK_INSIGHTS.totalPoints}</Text>
            <Text style={styles.pointsLabel}>Total Points</Text>
          </LinearGradient>
        </View>

        <View style={styles.statsGrid}>
          <View style={[styles.statCard, { backgroundColor: '#FF6B6B' }]}>
            <Heart size={28} color={colors.white} />
            <Text style={styles.statValue}>
              MWK {(MOCK_INSIGHTS.totalDonations / 1000).toFixed(0)}K
            </Text>
            <Text style={styles.statLabel}>Total Donations</Text>
          </View>

          <View style={[styles.statCard, { backgroundColor: '#4DABF7' }]}>
            <Target size={28} color={colors.white} />
            <Text style={styles.statValue}>{MOCK_INSIGHTS.totalActivities}</Text>
            <Text style={styles.statLabel}>Activities</Text>
          </View>

          <View style={[styles.statCard, { backgroundColor: '#51CF66' }]}>
            <Calendar size={28} color={colors.white} />
            <Text style={styles.statValue}>{MOCK_INSIGHTS.meetingsAttended}</Text>
            <Text style={styles.statLabel}>Meetings</Text>
          </View>

          <View style={[styles.statCard, { backgroundColor: '#FF922B' }]}>
            <Users size={28} color={colors.white} />
            <Text style={styles.statValue}>{MOCK_INSIGHTS.eventsParticipated}</Text>
            <Text style={styles.statLabel}>Events</Text>
          </View>
        </View>

        <View style={styles.chartCard}>
          <Text style={styles.chartTitle}>Donation History</Text>
          <Text style={styles.chartSubtitle}>Last 6 months</Text>

          <View style={styles.chart}>
            {MONTHLY_DATA.map((data, index) => {
              const barHeight = (data.donations / maxDonations) * 120;
              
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

          <View style={styles.legend}>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: colors.secondary }]} />
              <Text style={styles.legendText}>Donations (MWK)</Text>
            </View>
          </View>
        </View>

        <View style={styles.chartCard}>
          <Text style={styles.chartTitle}>Activity Participation</Text>
          <Text style={styles.chartSubtitle}>Last 6 months</Text>

          <View style={styles.chart}>
            {MONTHLY_DATA.map((data, index) => {
              const barHeight = (data.activities / 3) * 100;
              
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

          <View style={styles.legend}>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: colors.primary }]} />
              <Text style={styles.legendText}>Activities Count</Text>
            </View>
          </View>
        </View>

        <View style={styles.achievementsCard}>
          <Text style={styles.achievementsTitle}>Recent Achievements</Text>
          
          <View style={styles.achievement}>
            <View style={[styles.achievementIcon, { backgroundColor: '#FFD43B' }]}>
              <Award size={24} color={colors.white} />
            </View>
            <View style={styles.achievementContent}>
              <Text style={styles.achievementName}>Top Donor</Text>
              <Text style={styles.achievementDesc}>Donated over MWK 20,000</Text>
            </View>
          </View>

          <View style={styles.achievement}>
            <View style={[styles.achievementIcon, { backgroundColor: '#4DABF7' }]}>
              <Users size={24} color={colors.white} />
            </View>
            <View style={styles.achievementContent}>
              <Text style={styles.achievementName}>Active Member</Text>
              <Text style={styles.achievementDesc}>Attended 10+ events</Text>
            </View>
          </View>

          <View style={styles.achievement}>
            <View style={[styles.achievementIcon, { backgroundColor: '#51CF66' }]}>
              <Target size={24} color={colors.white} />
            </View>
            <View style={styles.achievementContent}>
              <Text style={styles.achievementName}>Consistent Participant</Text>
              <Text style={styles.achievementDesc}>Perfect meeting attendance</Text>
            </View>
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
  pointsCard: {
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 16,
    overflow: 'hidden',
  },
  pointsGradient: {
    padding: 32,
    alignItems: 'center',
  },
  pointsValue: {
    fontSize: 56,
    fontWeight: 'bold',
    color: colors.white,
    marginTop: 8,
  },
  pointsLabel: {
    fontSize: 16,
    color: colors.white,
    opacity: 0.9,
    marginTop: 4,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 20,
  },
  statCard: {
    width: (width - 56) / 2,
    borderRadius: 16,
    padding: 20,
  },
  statValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.white,
    marginTop: 12,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 13,
    color: colors.white,
    opacity: 0.9,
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
    height: 140,
    marginBottom: 16,
  },
  barContainer: {
    flex: 1,
    alignItems: 'center',
  },
  barWrapper: {
    height: 120,
    justifyContent: 'flex-end',
    marginBottom: 8,
  },
  bar: {
    width: 24,
    borderRadius: 4,
  },
  barLabel: {
    fontSize: 10,
    color: colors.gray,
  },
  legend: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 20,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: colors.lightGray,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  legendText: {
    fontSize: 12,
    color: colors.gray,
  },
  achievementsCard: {
    backgroundColor: colors.white,
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },
  achievementsTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.black,
    marginBottom: 16,
  },
  achievement: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  achievementIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  achievementContent: {
    flex: 1,
  },
  achievementName: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.black,
    marginBottom: 2,
  },
  achievementDesc: {
    fontSize: 13,
    color: colors.gray,
  },
});
