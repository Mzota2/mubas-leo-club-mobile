// template
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Stack, useRouter, useSegments } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import React, { useEffect } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { Alert } from "react-native";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

const queryClient = new QueryClient();

function RootLayoutNav() {
  const { user, loading, isAdmin } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;

    const inAuthGroup = segments[0] === '(auth)';
    const inAdminGroup = segments[0] === 'admin';
    const inTabsGroup = segments[0] === '(tabs)';

    // Check if user needs email verification
    if (user && !user.emailVerified && !inAuthGroup && segments[0] !== 'admin') {
      router.replace('/(auth)/verify-email');
      return;
    }

    // Handle unauthenticated users
    if (!user && !inAuthGroup) {
      router.replace('/(auth)/login');
      return;
    }

    // Handle authenticated users
    if (user) {
      // Redirect from auth screens to appropriate home
      if (inAuthGroup) {
        if (isAdmin()) {
          router.replace('/admin/dashboard');
        } else {
          router.replace('/(tabs)/home');
        }
        return;
      }

      // Protect admin routes - redirect non-admins
      if (inAdminGroup && !isAdmin()) {
        Alert.alert(
          'Access Denied',
          'You do not have permission to access this area.',
          [{ text: 'OK', onPress: () => router.replace('/(tabs)/home') }]
        );
        return;
      }
    }
  }, [user, loading, segments, router, isAdmin]);

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(auth)" options={{ headerShown: false }} />
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="admin/dashboard" options={{ headerShown: false }} />
      <Stack.Screen name="admin/membership" options={{ headerShown: false }} />
      <Stack.Screen name="admin/events" options={{ headerShown: false }} />
      <Stack.Screen name="admin/meetings" options={{ headerShown: false }} />
      <Stack.Screen name="admin/app-uploads" options={{ headerShown: false }} />
    </Stack>
  );
}

export default function RootLayout() {
  useEffect(() => {
    setTimeout(() => {
      SplashScreen.hideAsync();
    }, 1000);
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <GestureHandlerRootView style={{ flex: 1 }}>
          <RootLayoutNav />
        </GestureHandlerRootView>
      </AuthProvider>
    </QueryClientProvider>
  );
}
