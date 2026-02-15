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
import { LinearGradient } from 'expo-linear-gradient';
import { IdCard, Edit3 } from 'lucide-react-native';
import { useAuth } from '@/contexts/AuthContext';
import Button from '@/components/Button';
import { colors } from '@/constants/colors';

export default function ProfileScreen() {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    firstName: user?.firstName || '',
    middleName: user?.middleName || '',
    lastName: user?.lastName || '',
    userName: user?.userName || '',
    phone: user?.phone || '',
    dateOfBirth: user?.dateOfBirth || '',
  });

  const handleSave = () => {
    Alert.alert('Success', 'Profile updated successfully');
    setIsEditing(false);
  };

  const updateField = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <LinearGradient
      colors={[colors.primary, colors.secondary]}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <View style={styles.header}>
        <View style={styles.profileImageLarge}>
          <Text style={styles.profileInitial}>
            {user?.firstName?.[0] || 'L'}
          </Text>
        </View>

        <View style={styles.badgeContainer}>
          <View style={styles.idBadge}>
            <IdCard size={16} color={colors.white} />
            <Text style={styles.idText}>{user?.leoId || 'Leo-124537'}</Text>
          </View>
          <Text style={styles.userName}>{user?.userName || 'Leo Mzota'}</Text>
        </View>

        <View style={styles.roleBadge}>
          <IdCard size={14} color={colors.white} />
          <Text style={styles.roleText}>Membership Chair</Text>
          <Text style={styles.roleSubText}>Executive</Text>
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <TouchableOpacity
              style={styles.editButton}
              onPress={() => setIsEditing(!isEditing)}
            >
              <Edit3 size={20} color={colors.secondary} />
              <Text style={styles.editButtonText}>
                {isEditing ? 'Cancel' : 'Edit Profile'}
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.field}>
            <Text style={styles.fieldLabel}>First Name</Text>
            <TextInput
              style={[styles.fieldInput, !isEditing && styles.fieldInputDisabled]}
              value={formData.firstName}
              onChangeText={(value) => updateField('firstName', value)}
              editable={isEditing}
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.fieldLabel}>Middle Name</Text>
            <TextInput
              style={[styles.fieldInput, !isEditing && styles.fieldInputDisabled]}
              value={formData.middleName}
              onChangeText={(value) => updateField('middleName', value)}
              editable={isEditing}
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.fieldLabel}>Last Name</Text>
            <TextInput
              style={[styles.fieldInput, !isEditing && styles.fieldInputDisabled]}
              value={formData.lastName}
              onChangeText={(value) => updateField('lastName', value)}
              editable={isEditing}
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.fieldLabel}>User Name</Text>
            <TextInput
              style={[styles.fieldInput, !isEditing && styles.fieldInputDisabled]}
              value={formData.userName}
              onChangeText={(value) => updateField('userName', value)}
              editable={isEditing}
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.fieldLabel}>Phone</Text>
            <TextInput
              style={[styles.fieldInput, !isEditing && styles.fieldInputDisabled]}
              value={formData.phone}
              onChangeText={(value) => updateField('phone', value)}
              editable={isEditing}
              keyboardType="phone-pad"
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.fieldLabel}>Date of Birth</Text>
            <TextInput
              style={[styles.fieldInput, !isEditing && styles.fieldInputDisabled]}
              value={formData.dateOfBirth}
              onChangeText={(value) => updateField('dateOfBirth', value)}
              editable={isEditing}
            />
          </View>

          {isEditing && (
            <Button
              title="Save Changes"
              onPress={handleSave}
              style={styles.saveButton}
            />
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
    alignItems: 'center',
    paddingTop: 60,
    paddingBottom: 24,
    paddingHorizontal: 24,
  },
  profileImageLarge: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  profileInitial: {
    fontSize: 40,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  badgeContainer: {
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  idBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.secondary,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  idText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.white,
  },
  userName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.white,
  },
  roleBadge: {
    backgroundColor: colors.white,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  roleText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.secondary,
  },
  roleSubText: {
    fontSize: 12,
    color: colors.gray,
  },
  content: {
    flex: 1,
    backgroundColor: colors.background,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  card: {
    backgroundColor: colors.white,
    margin: 20,
    borderRadius: 16,
    padding: 20,
  },
  cardHeader: {
    marginBottom: 20,
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    alignSelf: 'flex-end',
  },
  editButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.secondary,
  },
  field: {
    marginBottom: 16,
  },
  fieldLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.gray,
    marginBottom: 8,
  },
  fieldInput: {
    backgroundColor: colors.background,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: colors.black,
    borderWidth: 1,
    borderColor: colors.lightGray,
  },
  fieldInputDisabled: {
    opacity: 0.7,
  },
  saveButton: {
    marginTop: 8,
  },
});
