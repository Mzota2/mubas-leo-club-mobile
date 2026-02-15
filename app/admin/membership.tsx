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
import { Users, Search, CheckCircle, XCircle } from 'lucide-react-native';
import { colors } from '@/constants/colors';
import { User, MembershipStatus } from '@/types';

const MOCK_MEMBERS: (User & { membershipStatus: MembershipStatus })[] = [
  {
    id: '1',
    email: 'john@example.com',
    firstName: 'John',
    lastName: 'Banda',
    userName: 'johnb',
    phone: '+265991234567',
    dateOfBirth: '2000-05-15',
    leoId: 'Leo-123456',
    role: 'chair',
    clubId: 'mubas-leo-club',
    createdAt: '2021-03-15',
    membershipStatus: {
      userId: '1',
      isRegistered: true,
      registrationDate: '2021-03-15',
      leoId: 'Leo-123456',
      status: 'active',
    },
  },
  {
    id: '2',
    email: 'mary@example.com',
    firstName: 'Mary',
    lastName: 'Phiri',
    userName: 'maryp',
    phone: '+265991234568',
    dateOfBirth: '2001-08-22',
    leoId: 'Leo-123457',
    role: 'executive',
    clubId: 'mubas-leo-club',
    createdAt: '2021-04-01',
    membershipStatus: {
      userId: '2',
      isRegistered: true,
      registrationDate: '2021-04-01',
      leoId: 'Leo-123457',
      status: 'active',
    },
  },
  {
    id: '3',
    email: 'peter@example.com',
    firstName: 'Peter',
    lastName: 'Mwale',
    userName: 'peterm',
    phone: '+265991234569',
    dateOfBirth: '2002-01-10',
    leoId: 'Leo-123458',
    role: 'member',
    clubId: 'mubas-leo-club',
    createdAt: '2021-05-10',
    membershipStatus: {
      userId: '3',
      isRegistered: false,
      leoId: 'Leo-123458',
      status: 'pending',
    },
  },
  {
    id: '4',
    email: 'grace@example.com',
    firstName: 'Grace',
    lastName: 'Kamanga',
    userName: 'gracek',
    phone: '+265991234570',
    dateOfBirth: '2001-11-30',
    leoId: 'Leo-123459',
    role: 'member',
    clubId: 'mubas-leo-club',
    createdAt: '2021-06-20',
    membershipStatus: {
      userId: '4',
      isRegistered: true,
      registrationDate: '2021-06-20',
      leoId: 'Leo-123459',
      status: 'active',
    },
  },
  {
    id: '5',
    email: 'daniel@example.com',
    firstName: 'Daniel',
    lastName: 'Chirwa',
    userName: 'danielc',
    phone: '+265991234571',
    dateOfBirth: '2000-07-18',
    leoId: 'Leo-123460',
    role: 'executive',
    clubId: 'mubas-leo-club',
    createdAt: '2021-07-15',
    membershipStatus: {
      userId: '5',
      isRegistered: false,
      leoId: 'Leo-123460',
      status: 'inactive',
    },
  },
  {
    id: '6',
    email: 'lucy@example.com',
    firstName: 'Lucy',
    lastName: 'Tembo',
    userName: 'lucyt',
    phone: '+265991234572',
    dateOfBirth: '2001-03-25',
    leoId: 'Leo-123461',
    role: 'member',
    clubId: 'mubas-leo-club',
    createdAt: '2021-08-01',
    membershipStatus: {
      userId: '6',
      isRegistered: false,
      leoId: 'Leo-123461',
      status: 'pending',
    },
  },
];

type FilterType = 'all' | 'registered' | 'not-registered';

export default function MembershipManagementScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<FilterType>('all');

  const filteredMembers = MOCK_MEMBERS.filter((member) => {
    const query = searchQuery.toLowerCase();
    const matchesSearch =
      member.firstName.toLowerCase().includes(query) ||
      member.lastName.toLowerCase().includes(query) ||
      member.leoId.toLowerCase().includes(query) ||
      member.email.toLowerCase().includes(query);

    if (filter === 'registered') {
      return matchesSearch && member.membershipStatus.isRegistered;
    } else if (filter === 'not-registered') {
      return matchesSearch && !member.membershipStatus.isRegistered;
    }
    return matchesSearch;
  });

  const registeredCount = MOCK_MEMBERS.filter(m => m.membershipStatus.isRegistered).length;
  const notRegisteredCount = MOCK_MEMBERS.filter(m => !m.membershipStatus.isRegistered).length;

  return (
    <LinearGradient
      colors={[colors.primary, colors.secondary]}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <View style={styles.header}>
        <Users size={28} color={colors.white} />
        <Text style={styles.headerTitle}>Membership</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.statsCards}>
          <View style={[styles.statsCard, { backgroundColor: '#51CF66' }]}>
            <CheckCircle size={24} color={colors.white} />
            <Text style={styles.statsValue}>{registeredCount}</Text>
            <Text style={styles.statsLabel}>Registered</Text>
          </View>

          <View style={[styles.statsCard, { backgroundColor: '#FF6B6B' }]}>
            <XCircle size={24} color={colors.white} />
            <Text style={styles.statsValue}>{notRegisteredCount}</Text>
            <Text style={styles.statsLabel}>Not Registered</Text>
          </View>
        </View>

        <View style={styles.filtersSection}>
          <View style={styles.searchContainer}>
            <Search size={20} color={colors.gray} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search members..."
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholderTextColor={colors.gray}
            />
          </View>

          <View style={styles.filterButtons}>
            <TouchableOpacity
              style={[
                styles.filterButton,
                filter === 'all' && styles.filterButtonActive,
              ]}
              onPress={() => setFilter('all')}
            >
              <Text
                style={[
                  styles.filterButtonText,
                  filter === 'all' && styles.filterButtonTextActive,
                ]}
              >
                All ({MOCK_MEMBERS.length})
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.filterButton,
                filter === 'registered' && styles.filterButtonActive,
              ]}
              onPress={() => setFilter('registered')}
            >
              <Text
                style={[
                  styles.filterButtonText,
                  filter === 'registered' && styles.filterButtonTextActive,
                ]}
              >
                Registered ({registeredCount})
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.filterButton,
                filter === 'not-registered' && styles.filterButtonActive,
              ]}
              onPress={() => setFilter('not-registered')}
            >
              <Text
                style={[
                  styles.filterButtonText,
                  filter === 'not-registered' && styles.filterButtonTextActive,
                ]}
              >
                Not Registered ({notRegisteredCount})
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.membersList}>
          {filteredMembers.map((member) => (
            <View key={member.id} style={styles.memberCard}>
              <View style={styles.memberHeader}>
                <View style={styles.memberAvatar}>
                  <Text style={styles.memberInitial}>
                    {member.firstName[0]}{member.lastName[0]}
                  </Text>
                </View>
                
                <View style={styles.memberInfo}>
                  <Text style={styles.memberName}>
                    {member.firstName} {member.lastName}
                  </Text>
                  <Text style={styles.memberLeoId}>{member.leoId}</Text>
                  <Text style={styles.memberEmail}>{member.email}</Text>
                </View>

                <View style={styles.statusBadgeContainer}>
                  {member.membershipStatus.isRegistered ? (
                    <View style={[styles.statusBadge, { backgroundColor: '#51CF66' }]}>
                      <CheckCircle size={14} color={colors.white} />
                      <Text style={styles.statusText}>Registered</Text>
                    </View>
                  ) : (
                    <View style={[styles.statusBadge, { backgroundColor: '#FF6B6B' }]}>
                      <XCircle size={14} color={colors.white} />
                      <Text style={styles.statusText}>Not Registered</Text>
                    </View>
                  )}
                </View>
              </View>

              <View style={styles.memberDetails}>
                <View style={styles.detailItem}>
                  <Text style={styles.detailLabel}>Phone:</Text>
                  <Text style={styles.detailValue}>{member.phone}</Text>
                </View>
                <View style={styles.detailItem}>
                  <Text style={styles.detailLabel}>Role:</Text>
                  <Text style={styles.detailValue}>
                    {member.role.charAt(0).toUpperCase() + member.role.slice(1)}
                  </Text>
                </View>
                <View style={styles.detailItem}>
                  <Text style={styles.detailLabel}>Status:</Text>
                  <Text style={[
                    styles.detailValue,
                    { color: member.membershipStatus.status === 'active' ? '#51CF66' : '#FF922B' }
                  ]}>
                    {member.membershipStatus.status.charAt(0).toUpperCase() + 
                     member.membershipStatus.status.slice(1)}
                  </Text>
                </View>
                {member.membershipStatus.registrationDate && (
                  <View style={styles.detailItem}>
                    <Text style={styles.detailLabel}>Registered:</Text>
                    <Text style={styles.detailValue}>
                      {new Date(member.membershipStatus.registrationDate).toLocaleDateString()}
                    </Text>
                  </View>
                )}
              </View>
            </View>
          ))}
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
  statsCards: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 20,
  },
  statsCard: {
    flex: 1,
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
  },
  statsValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.white,
    marginTop: 8,
  },
  statsLabel: {
    fontSize: 13,
    color: colors.white,
    opacity: 0.9,
    marginTop: 4,
  },
  filtersSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 12,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: colors.black,
  },
  filterButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  filterButton: {
    flex: 1,
    backgroundColor: colors.white,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  filterButtonActive: {
    backgroundColor: colors.secondary,
  },
  filterButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.gray,
  },
  filterButtonTextActive: {
    color: colors.white,
  },
  membersList: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  memberCard: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  memberHeader: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  memberAvatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.secondary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  memberInitial: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.white,
  },
  memberInfo: {
    flex: 1,
  },
  memberName: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.black,
    marginBottom: 4,
  },
  memberLeoId: {
    fontSize: 12,
    color: colors.gray,
    marginBottom: 2,
  },
  memberEmail: {
    fontSize: 12,
    color: colors.gray,
  },
  statusBadgeContainer: {
    justifyContent: 'center',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    gap: 4,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.white,
  },
  memberDetails: {
    gap: 8,
  },
  detailItem: {
    flexDirection: 'row',
  },
  detailLabel: {
    fontSize: 13,
    color: colors.gray,
    width: 100,
  },
  detailValue: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.black,
    flex: 1,
  },
});
