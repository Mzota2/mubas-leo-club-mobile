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
import { Upload, Plus, Edit, Trash2, Search, Package, Download, Calendar } from 'lucide-react-native';
import { colors } from '@/constants/colors';
import { useAuth } from '@/contexts/AuthContext';
import * as DocumentPicker from 'expo-document-picker';

interface AppUpload {
  id: string;
  name: string;
  version: string;
  platform: 'ios' | 'android' | 'both';
  fileUrl: string;
  description: string;
  releaseNotes: string;
  uploadedBy: string;
  uploadedAt: string;
  downloadCount: number;
  status: 'active' | 'draft' | 'archived';
}

const MOCK_UPLOADS: AppUpload[] = [
  {
    id: '1',
    name: 'Leo Club App',
    version: '1.0.0',
    platform: 'both',
    fileUrl: 'https://example.com/app.apk',
    description: 'Main mobile application for Leo Club members',
    releaseNotes: 'Initial release with core features',
    uploadedBy: 'admin1',
    uploadedAt: '2024-06-01',
    downloadCount: 150,
    status: 'active',
  },
  {
    id: '2',
    name: 'Leo Club App',
    version: '1.1.0',
    platform: 'android',
    fileUrl: 'https://example.com/app-v1.1.0.apk',
    description: 'Updated version with bug fixes',
    releaseNotes: 'Fixed authentication issues, improved performance',
    uploadedBy: 'admin1',
    uploadedAt: '2024-06-10',
    downloadCount: 45,
    status: 'active',
  },
];

export default function AdminAppUploadsScreen() {
  const { user } = useAuth();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [uploads, setUploads] = useState(MOCK_UPLOADS);

  const filteredUploads = uploads.filter((upload) =>
    upload.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    upload.version.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleUploadApp = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: ['application/vnd.android.package-archive', 'application/octet-stream'],
        copyToCacheDirectory: true,
      });

      if (!result.canceled) {
        Alert.alert(
          'Upload App',
          'App upload form will be implemented. File selected: ' + result.assets[0].name
        );
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to pick document');
    }
  };

  const handleEditUpload = (uploadId: string) => {
    Alert.alert('Edit Upload', `Edit upload ${uploadId}`);
  };

  const handleDeleteUpload = (uploadId: string) => {
    Alert.alert(
      'Delete Upload',
      'Are you sure you want to delete this upload?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            setUploads(uploads.filter((u) => u.id !== uploadId));
          },
        },
      ]
    );
  };

  const getStatusColor = (status: AppUpload['status']) => {
    const colors: Record<AppUpload['status'], string> = {
      active: '#51CF66',
      draft: '#FFD43B',
      archived: '#FF6B6B',
    };
    return colors[status] || '#666';
  };

  const getPlatformIcon = (platform: AppUpload['platform']) => {
    return platform === 'both' ? '📱' : platform === 'ios' ? '🍎' : '🤖';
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
          <Text style={styles.headerTitle}>App Uploads</Text>
          <Text style={styles.headerSubtitle}>
            {user?.firstName} • Admin
          </Text>
        </View>
        <TouchableOpacity
          style={styles.addButton}
          onPress={handleUploadApp}
        >
          <Plus size={24} color={colors.white} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.searchContainer}>
          <Search size={20} color={colors.gray} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search uploads..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor={colors.gray}
          />
        </View>

        <View style={styles.uploadsList}>
          {filteredUploads.map((upload) => (
            <View key={upload.id} style={styles.uploadCard}>
              <View style={styles.uploadHeader}>
                <View style={styles.uploadInfo}>
                  <View style={styles.uploadTitleRow}>
                    <Package size={24} color={colors.secondary} />
                    <View style={styles.uploadTitleContainer}>
                      <Text style={styles.uploadTitle}>{upload.name}</Text>
                      <Text style={styles.uploadVersion}>v{upload.version}</Text>
                    </View>
                  </View>
                  <View style={styles.uploadMeta}>
                    <View style={[styles.statusBadge, { backgroundColor: getStatusColor(upload.status) }]}>
                      <Text style={styles.statusText}>
                        {upload.status.charAt(0).toUpperCase() + upload.status.slice(1)}
                      </Text>
                    </View>
                    <Text style={styles.platformText}>
                      {getPlatformIcon(upload.platform)} {upload.platform.toUpperCase()}
                    </Text>
                  </View>
                </View>
                <View style={styles.uploadActions}>
                  <TouchableOpacity
                    style={styles.actionButton}
                    onPress={() => handleEditUpload(upload.id)}
                  >
                    <Edit size={18} color={colors.secondary} />
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.actionButton, styles.deleteButton]}
                    onPress={() => handleDeleteUpload(upload.id)}
                  >
                    <Trash2 size={18} color="#FF6B6B" />
                  </TouchableOpacity>
                </View>
              </View>

              <Text style={styles.uploadDescription}>{upload.description}</Text>

              <View style={styles.uploadDetails}>
                <View style={styles.detailItem}>
                  <Download size={16} color={colors.gray} />
                  <Text style={styles.detailText}>
                    {upload.downloadCount} downloads
                  </Text>
                </View>
                <View style={styles.detailItem}>
                  <Calendar size={16} color={colors.gray} />
                  <Text style={styles.detailText}>
                    {new Date(upload.uploadedAt).toLocaleDateString()}
                  </Text>
                </View>
              </View>

              {upload.releaseNotes && (
                <View style={styles.releaseNotesSection}>
                  <Text style={styles.releaseNotesTitle}>Release Notes:</Text>
                  <Text style={styles.releaseNotesText}>{upload.releaseNotes}</Text>
                </View>
              )}

              <TouchableOpacity style={styles.downloadButton}>
                <Download size={16} color={colors.white} />
                <Text style={styles.downloadButtonText}>Download File</Text>
              </TouchableOpacity>
            </View>
          ))}

          {filteredUploads.length === 0 && (
            <View style={styles.emptyState}>
              <Upload size={48} color={colors.gray} />
              <Text style={styles.emptyText}>No uploads found</Text>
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
  uploadsList: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  uploadCard: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  uploadHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  uploadInfo: {
    flex: 1,
  },
  uploadTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 8,
  },
  uploadTitleContainer: {
    flex: 1,
  },
  uploadTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.black,
  },
  uploadVersion: {
    fontSize: 12,
    color: colors.gray,
    marginTop: 2,
  },
  uploadMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.white,
  },
  platformText: {
    fontSize: 12,
    color: colors.gray,
    fontWeight: '600',
  },
  uploadActions: {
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
  uploadDescription: {
    fontSize: 14,
    color: colors.gray,
    marginBottom: 12,
    lineHeight: 20,
  },
  uploadDetails: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 12,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  detailText: {
    fontSize: 13,
    color: colors.gray,
  },
  releaseNotesSection: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: colors.background,
  },
  releaseNotesTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.black,
    marginBottom: 8,
  },
  releaseNotesText: {
    fontSize: 13,
    color: colors.gray,
    lineHeight: 20,
  },
  downloadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.secondary,
    paddingVertical: 12,
    borderRadius: 10,
    marginTop: 12,
    gap: 8,
  },
  downloadButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.white,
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

