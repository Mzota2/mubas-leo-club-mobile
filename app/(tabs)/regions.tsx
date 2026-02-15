import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MapPin, ChevronDown, ChevronUp, Users } from 'lucide-react-native';
import { colors } from '@/constants/colors';
import { Region } from '@/types';

const MOCK_REGIONS: Region[] = [
  {
    id: '1',
    name: 'Region A',
    zones: [
      {
        id: '1-1',
        name: 'Zone 1',
        regionId: '1',
        clubs: [
          {
            id: 'mubas-leo-club',
            name: 'MUBAS Leo Club',
            region: 'Region A',
            zone: 'Zone 1',
            age: 5,
            memberCount: 45,
            establishedDate: '2021-03-15',
          },
          {
            id: 'poly-leo-club',
            name: 'Polytechnic Leo Club',
            region: 'Region A',
            zone: 'Zone 1',
            age: 8,
            memberCount: 62,
            establishedDate: '2018-06-20',
          },
        ],
      },
      {
        id: '1-2',
        name: 'Zone 2',
        regionId: '1',
        clubs: [
          {
            id: 'chanco-leo-club',
            name: 'Chancellor Leo Club',
            region: 'Region A',
            zone: 'Zone 2',
            age: 10,
            memberCount: 58,
            establishedDate: '2016-09-10',
          },
        ],
      },
    ],
  },
  {
    id: '2',
    name: 'Region B',
    zones: [
      {
        id: '2-1',
        name: 'Zone 1',
        regionId: '2',
        clubs: [
          {
            id: 'mzuzu-leo-club',
            name: 'Mzuzu Leo Club',
            region: 'Region B',
            zone: 'Zone 1',
            age: 7,
            memberCount: 52,
            establishedDate: '2019-04-15',
          },
          {
            id: 'karonga-leo-club',
            name: 'Karonga Leo Club',
            region: 'Region B',
            zone: 'Zone 1',
            age: 3,
            memberCount: 28,
            establishedDate: '2023-01-20',
          },
        ],
      },
      {
        id: '2-2',
        name: 'Zone 2',
        regionId: '2',
        clubs: [
          {
            id: 'rumphi-leo-club',
            name: 'Rumphi Leo Club',
            region: 'Region B',
            zone: 'Zone 2',
            age: 4,
            memberCount: 35,
            establishedDate: '2022-07-10',
          },
        ],
      },
    ],
  },
  {
    id: '3',
    name: 'Region C',
    zones: [
      {
        id: '3-1',
        name: 'Zone 1',
        regionId: '3',
        clubs: [
          {
            id: 'zomba-leo-club',
            name: 'Zomba Leo Club',
            region: 'Region C',
            zone: 'Zone 1',
            age: 6,
            memberCount: 48,
            establishedDate: '2020-02-15',
          },
        ],
      },
    ],
  },
];

export default function RegionsScreen() {
  const [expandedRegions, setExpandedRegions] = useState<string[]>([]);
  const [expandedZones, setExpandedZones] = useState<string[]>([]);

  const toggleRegion = (regionId: string) => {
    setExpandedRegions(prev =>
      prev.includes(regionId)
        ? prev.filter(id => id !== regionId)
        : [...prev, regionId]
    );
  };

  const toggleZone = (zoneId: string) => {
    setExpandedZones(prev =>
      prev.includes(zoneId)
        ? prev.filter(id => id !== zoneId)
        : [...prev, zoneId]
    );
  };

  const getTotalClubs = (region: Region) => {
    return region.zones.reduce((total, zone) => total + zone.clubs.length, 0);
  };

  const getTotalMembers = (region: Region) => {
    return region.zones.reduce(
      (total, zone) => total + zone.clubs.reduce((sum, club) => sum + club.memberCount, 0),
      0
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
        <MapPin size={28} color={colors.white} />
        <Text style={styles.headerTitle}>Regions & Zones</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.statsCard}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{MOCK_REGIONS.length}</Text>
            <Text style={styles.statLabel}>Regions</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>
              {MOCK_REGIONS.reduce((total, r) => total + r.zones.length, 0)}
            </Text>
            <Text style={styles.statLabel}>Zones</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>
              {MOCK_REGIONS.reduce((total, r) => total + getTotalClubs(r), 0)}
            </Text>
            <Text style={styles.statLabel}>Clubs</Text>
          </View>
        </View>

        {MOCK_REGIONS.map((region) => (
          <View key={region.id} style={styles.regionCard}>
            <TouchableOpacity
              style={styles.regionHeader}
              onPress={() => toggleRegion(region.id)}
            >
              <View style={styles.regionIcon}>
                <MapPin size={24} color={colors.secondary} />
              </View>
              
              <View style={styles.regionInfo}>
                <Text style={styles.regionName}>{region.name}</Text>
                <Text style={styles.regionStats}>
                  {getTotalClubs(region)} clubs • {getTotalMembers(region)} members
                </Text>
              </View>

              {expandedRegions.includes(region.id) ? (
                <ChevronUp size={24} color={colors.gray} />
              ) : (
                <ChevronDown size={24} color={colors.gray} />
              )}
            </TouchableOpacity>

            {expandedRegions.includes(region.id) && (
              <View style={styles.zonesContainer}>
                {region.zones.map((zone) => (
                  <View key={zone.id} style={styles.zoneCard}>
                    <TouchableOpacity
                      style={styles.zoneHeader}
                      onPress={() => toggleZone(zone.id)}
                    >
                      <Text style={styles.zoneName}>{zone.name}</Text>
                      <Text style={styles.zoneStats}>{zone.clubs.length} clubs</Text>
                      {expandedZones.includes(zone.id) ? (
                        <ChevronUp size={20} color={colors.gray} />
                      ) : (
                        <ChevronDown size={20} color={colors.gray} />
                      )}
                    </TouchableOpacity>

                    {expandedZones.includes(zone.id) && (
                      <View style={styles.clubsContainer}>
                        {zone.clubs.map((club) => (
                          <View key={club.id} style={styles.clubCard}>
                            <View style={styles.clubHeader}>
                              <Users size={20} color={colors.secondary} />
                              <Text style={styles.clubName}>{club.name}</Text>
                            </View>
                            
                            <View style={styles.clubDetails}>
                              <View style={styles.clubDetail}>
                                <Text style={styles.clubDetailLabel}>Members:</Text>
                                <Text style={styles.clubDetailValue}>{club.memberCount}</Text>
                              </View>
                              <View style={styles.clubDetail}>
                                <Text style={styles.clubDetailLabel}>Age:</Text>
                                <Text style={styles.clubDetailValue}>{club.age} years</Text>
                              </View>
                              <View style={styles.clubDetail}>
                                <Text style={styles.clubDetailLabel}>Established:</Text>
                                <Text style={styles.clubDetailValue}>
                                  {new Date(club.establishedDate).toLocaleDateString('en-US', {
                                    month: 'short',
                                    year: 'numeric',
                                  })}
                                </Text>
                              </View>
                            </View>
                          </View>
                        ))}
                      </View>
                    )}
                  </View>
                ))}
              </View>
            )}
          </View>
        ))}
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
    paddingHorizontal: 20,
  },
  statsCard: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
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
    backgroundColor: colors.lightGray,
  },
  regionCard: {
    backgroundColor: colors.white,
    borderRadius: 16,
    marginBottom: 12,
    overflow: 'hidden',
  },
  regionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  regionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  regionInfo: {
    flex: 1,
  },
  regionName: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.black,
    marginBottom: 4,
  },
  regionStats: {
    fontSize: 12,
    color: colors.gray,
  },
  zonesContainer: {
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  zoneCard: {
    backgroundColor: colors.background,
    borderRadius: 12,
    marginBottom: 8,
    overflow: 'hidden',
  },
  zoneHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
  },
  zoneName: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: colors.black,
  },
  zoneStats: {
    fontSize: 12,
    color: colors.gray,
    marginRight: 8,
  },
  clubsContainer: {
    paddingHorizontal: 12,
    paddingBottom: 12,
  },
  clubCard: {
    backgroundColor: colors.white,
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
    borderLeftWidth: 3,
    borderLeftColor: colors.secondary,
  },
  clubHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 8,
  },
  clubName: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.black,
  },
  clubDetails: {
    gap: 4,
  },
  clubDetail: {
    flexDirection: 'row',
  },
  clubDetailLabel: {
    fontSize: 12,
    color: colors.gray,
    width: 80,
  },
  clubDetailValue: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.black,
  },
});
