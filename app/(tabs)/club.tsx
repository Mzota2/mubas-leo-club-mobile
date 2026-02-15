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
import { Users, MapPin, Calendar, Search, Shield, Star } from 'lucide-react-native';
import { colors } from '@/constants/colors';
import { User, Club } from '@/types';

const MOCK_CLUB: Club = {
  id: 'mubas-leo-club',
  name: 'MUBAS Leo Club',
  region: 'Region A',
  zone: 'Zone 1',
  age: 5,
  memberCount: 45,
  establishedDate: '2021-03-15',
};

const MOCK_MEMBERS: User[] = [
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
  },
];

export default function ClubScreen() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredMembers = MOCK_MEMBERS.filter((member) => {
    const query = searchQuery.toLowerCase();
    return (
      member.firstName.toLowerCase().includes(query) ||
      member.lastName.toLowerCase().includes(query) ||
      member.leoId.toLowerCase().includes(query)
    );
  });

  const getRoleColor = (role: string) => {
    if (role === 'chair') return colors.primary;
    if (role === 'executive') return colors.secondary;
    return colors.gray;
  };

  const getRoleIcon = (role: string) => {
    if (role === 'chair') return <Star size={14} color={colors.primary} />;
    if (role === 'executive') return <Shield size={14} color={colors.secondary} />;
    return null;
  };

  return (
    <LinearGradient
      colors={[colors.primary, colors.secondary]}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <View style={styles.header}>
        <Users size={28} color={colors.white} />
        <Text style={styles.headerTitle}>My Club</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.clubCard}>
          <View style={styles.clubIcon}>
            <Users size={32} color={colors.secondary} />
          </View>
          
          <Text style={styles.clubName}>{MOCK_CLUB.name}</Text>
          
          <View style={styles.clubStats}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{MOCK_CLUB.memberCount}</Text>
              <Text style={styles.statLabel}>Members</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{MOCK_CLUB.age}</Text>
              <Text style={styles.statLabel}>Years</Text>
            </View>
          </View>

          <View style={styles.clubDetails}>
            <View style={styles.detailRow}>
              <MapPin size={16} color={colors.gray} />
              <Text style={styles.detailText}>
                {MOCK_CLUB.region} • {MOCK_CLUB.zone}
              </Text>
            </View>
            <View style={styles.detailRow}>
              <Calendar size={16} color={colors.gray} />
              <Text style={styles.detailText}>
                Est. {new Date(MOCK_CLUB.establishedDate).toLocaleDateString('en-US', {
                  month: 'long',
                  year: 'numeric',
                })}
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.membersSection}>
          <Text style={styles.sectionTitle}>Club Members</Text>
          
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

          {filteredMembers.map((member) => (
            <TouchableOpacity key={member.id} style={styles.memberCard}>
              <View style={styles.memberAvatar}>
                <Text style={styles.memberInitial}>
                  {member.firstName[0]}{member.lastName[0]}
                </Text>
              </View>
              
              <View style={styles.memberInfo}>
                <View style={styles.memberHeader}>
                  <Text style={styles.memberName}>
                    {member.firstName} {member.lastName}
                  </Text>
                  {getRoleIcon(member.role)}
                </View>
                <Text style={styles.memberLeoId}>{member.leoId}</Text>
                <View style={[styles.roleBadge, { backgroundColor: `${getRoleColor(member.role)}20` }]}>
                  <Text style={[styles.roleText, { color: getRoleColor(member.role) }]}>
                    {member.role.charAt(0).toUpperCase() + member.role.slice(1)}
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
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
  clubCard: {
    backgroundColor: colors.white,
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    marginBottom: 20,
  },
  clubIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  clubName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.black,
    marginBottom: 16,
  },
  clubStats: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  statItem: {
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  statValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  statLabel: {
    fontSize: 12,
    color: colors.gray,
    marginTop: 4,
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: colors.lightGray,
  },
  clubDetails: {
    width: '100%',
    gap: 12,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  detailText: {
    fontSize: 14,
    color: colors.gray,
  },
  membersSection: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.black,
    marginBottom: 16,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 16,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: colors.black,
  },
  memberCard: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    marginBottom: 12,
  },
  memberAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.secondary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  memberInitial: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.white,
  },
  memberInfo: {
    flex: 1,
  },
  memberHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
  memberName: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.black,
  },
  memberLeoId: {
    fontSize: 12,
    color: colors.gray,
    marginBottom: 8,
  },
  roleBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  roleText: {
    fontSize: 11,
    fontWeight: '600',
  },
});
