import { useState, useEffect } from 'react';
import createContextHook from '@nkzw/create-context-hook';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  User as FirebaseUser,
  sendEmailVerification,
  sendPasswordResetEmail,
  GoogleAuthProvider,
  signInWithCredential,
  updateProfile,
} from 'firebase/auth';
import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';
import { User } from '@/types';
import { validateSignUpData, formatValidationErrors } from '@/utils/validation';
import * as WebBrowser from 'expo-web-browser';
import * as Google from 'expo-auth-session/providers/google';

// Complete web browser auth session for Google
WebBrowser.maybeCompleteAuthSession();

export const [AuthProvider, useAuth] = createContextHook(() => {
  const [user, setUser] = useState<User | null>(null);
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [loading, setLoading] = useState(true);

  // Google OAuth configuration
  const [request, response, promptAsync] = Google.useAuthRequest({
    iosClientId: process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID,
    androidClientId: process.env.EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID,
    webClientId: process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID,
  });

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setFirebaseUser(firebaseUser);
      
      if (firebaseUser) {
        try {
          // Reload user to get latest email verification status
          await firebaseUser.reload();
          
          const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
          if (userDoc.exists()) {
            const userData = userDoc.data() as User;
            // Sync emailVerified status from Firebase
            const updatedUser: User = {
              ...userData,
              id: firebaseUser.uid,
              emailVerified: firebaseUser.emailVerified,
            };
            setUser(updatedUser);
            
            // Update Firestore if emailVerified status changed
            if (userData.emailVerified !== firebaseUser.emailVerified) {
              await updateDoc(doc(db, 'users', firebaseUser.uid), {
                emailVerified: firebaseUser.emailVerified,
                updatedAt: new Date().toISOString(),
              });
            }
          } else {
            // User exists in Firebase but not in Firestore - create profile
            if (firebaseUser.email) {
              const newUser: User = {
                id: firebaseUser.uid,
                email: firebaseUser.email,
                firstName: firebaseUser.displayName?.split(' ')[0] || '',
                lastName: firebaseUser.displayName?.split(' ').slice(1).join(' ') || '',
                userName: firebaseUser.email.split('@')[0],
                phone: '',
                dateOfBirth: '',
                leoId: `Leo-${Math.floor(100000 + Math.random() * 900000)}`,
                role: 'member',
                clubId: 'mubas-leo-club',
                emailVerified: firebaseUser.emailVerified,
                createdAt: new Date().toISOString(),
              };
              await setDoc(doc(db, 'users', firebaseUser.uid), newUser);
              setUser(newUser);
            }
          }
        } catch (error) {
          console.error('Error fetching user data:', error);
        }
      } else {
        setUser(null);
      }
      
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  // Handle Google OAuth response
  useEffect(() => {
    if (response?.type === 'success') {
      const { id_token } = response.params;
      if (id_token) {
        handleGoogleSignIn(id_token);
      }
    } else if (response?.type === 'error') {
      console.error('Google OAuth error:', response.error);
    }
  }, [response]);

  const handleGoogleSignIn = async (idToken: string) => {
    try {
      const credential = GoogleAuthProvider.credential(idToken);
      const userCredential = await signInWithCredential(auth, credential);
      const userId = userCredential.user.uid;

      // Check if user exists in Firestore
      const userDoc = await getDoc(doc(db, 'users', userId));
      if (!userDoc.exists() && userCredential.user.email) {
        // Create new user profile
        const newUser: User = {
          id: userId,
          email: userCredential.user.email,
          firstName: userCredential.user.displayName?.split(' ')[0] || '',
          lastName: userCredential.user.displayName?.split(' ').slice(1).join(' ') || '',
          userName: userCredential.user.email.split('@')[0],
          phone: '',
          dateOfBirth: '',
          leoId: `Leo-${Math.floor(100000 + Math.random() * 900000)}`,
          role: 'member',
          clubId: 'mubas-leo-club',
          emailVerified: userCredential.user.emailVerified,
          profileImage: userCredential.user.photoURL || undefined,
          createdAt: new Date().toISOString(),
        };
        await setDoc(doc(db, 'users', userId), newUser);
      }
    } catch (error: any) {
      console.error('Google sign in error:', error);
      throw new Error(error.message || 'Google sign in failed');
    }
  };

  const signIn = async (email: string, password: string) => {
    try {
      if (!email || !password) {
        throw new Error('Email and password are required');
      }

      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      
      // Check if email is verified
      if (!userCredential.user.emailVerified) {
        throw new Error('Please verify your email before signing in. Check your inbox for the verification link.');
      }
    } catch (error: any) {
      console.error('Sign in error:', error);
      // Provide user-friendly error messages
      if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password') {
        throw new Error('Invalid email or password');
      } else if (error.code === 'auth/invalid-email') {
        throw new Error('Invalid email address');
      } else if (error.code === 'auth/too-many-requests') {
        throw new Error('Too many failed attempts. Please try again later.');
      }
      throw new Error(error.message || 'Sign in failed');
    }
  };

  const signUp = async (email: string, password: string, userData: Partial<User>) => {
    try {
      // Validate input data
      const validationErrors = validateSignUpData({
        firstName: userData.firstName || '',
        middleName: userData.middleName,
        lastName: userData.lastName || '',
        userName: userData.userName || '',
        email,
        phone: userData.phone || '',
        dateOfBirth: userData.dateOfBirth || '',
        password,
        confirmPassword: password, // For validation, we'll check separately
        clubId: userData.clubId,
      });

      if (validationErrors.length > 0) {
        throw new Error(formatValidationErrors(validationErrors));
      }

      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const userId = userCredential.user.uid;

      // Update Firebase profile with display name
      if (userData.firstName && userData.lastName) {
        await updateProfile(userCredential.user, {
          displayName: `${userData.firstName} ${userData.lastName}`,
        });
      }

      // Send email verification
      await sendEmailVerification(userCredential.user);

      const newUser: User = {
        id: userId,
        email,
        firstName: userData.firstName || '',
        middleName: userData.middleName,
        lastName: userData.lastName || '',
        userName: userData.userName || '',
        phone: userData.phone || '',
        dateOfBirth: userData.dateOfBirth || '',
        leoId: `Leo-${Math.floor(100000 + Math.random() * 900000)}`,
        role: 'member',
        clubId: userData.clubId || 'mubas-leo-club',
        emailVerified: false,
        createdAt: new Date().toISOString(),
      };

      await setDoc(doc(db, 'users', userId), newUser);
      setUser(newUser);

      // Return user credential for email verification screen
      return userCredential;
    } catch (error: any) {
      console.error('Sign up error:', error);
      // Provide user-friendly error messages
      if (error.code === 'auth/email-already-in-use') {
        throw new Error('This email is already registered. Please sign in instead.');
      } else if (error.code === 'auth/invalid-email') {
        throw new Error('Invalid email address');
      } else if (error.code === 'auth/weak-password') {
        throw new Error('Password is too weak. Please use a stronger password.');
      }
      throw new Error(error.message || 'Sign up failed');
    }
  };

  const signInWithGoogle = async () => {
    try {
      // Check if Google OAuth is configured
      const hasGoogleConfig = 
        process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID ||
        process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID ||
        process.env.EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID;

      if (!hasGoogleConfig) {
        throw new Error(
          'Google sign-in is not configured. Please add Google OAuth credentials to your environment variables:\n' +
          'EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID\n' +
          'EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID (for iOS)\n' +
          'EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID (for Android)'
        );
      }

      if (!request) {
        throw new Error('Google authentication request not ready. Please try again.');
      }

      // Prompt for Google authentication
      const result = await promptAsync();
      
      if (result.type === 'cancel') {
        throw new Error('Google sign-in was cancelled');
      }

      if (result.type === 'error') {
        throw new Error(result.error?.message || 'Google sign-in failed');
      }

      // The actual sign-in will be handled by the useEffect hook above
      // when the response is received
    } catch (error: any) {
      console.error('Google sign in error:', error);
      throw new Error(error.message || 'Google sign in failed');
    }
  };

  const sendVerificationEmail = async () => {
    try {
      if (!firebaseUser) {
        throw new Error('No user signed in');
      }
      await sendEmailVerification(firebaseUser);
    } catch (error: any) {
      console.error('Send verification email error:', error);
      throw new Error(error.message || 'Failed to send verification email');
    }
  };

  const verifyEmail = async () => {
    try {
      if (!firebaseUser) {
        throw new Error('No user signed in');
      }
      await firebaseUser.reload();
      
      if (firebaseUser.emailVerified) {
        // Update Firestore
        if (user) {
          await updateDoc(doc(db, 'users', firebaseUser.uid), {
            emailVerified: true,
            updatedAt: new Date().toISOString(),
          });
          setUser({ ...user, emailVerified: true });
        }
        return true;
      }
      return false;
    } catch (error: any) {
      console.error('Verify email error:', error);
      throw new Error(error.message || 'Failed to verify email');
    }
  };

  const resetPassword = async (email: string) => {
    try {
      if (!email) {
        throw new Error('Email is required');
      }
      await sendPasswordResetEmail(auth, email);
    } catch (error: any) {
      console.error('Reset password error:', error);
      if (error.code === 'auth/user-not-found') {
        throw new Error('No account found with this email address');
      }
      throw new Error(error.message || 'Failed to send password reset email');
    }
  };

  const signOut = async () => {
    try {
      await firebaseSignOut(auth);
      setUser(null);
    } catch (error) {
      console.error('Sign out error:', error);
      throw error;
    }
  };

  const isAdmin = () => {
    return user?.role === 'admin';
  };

  const isMember = () => {
    return user?.role === 'member' || user?.role === 'executive' || user?.role === 'chair';
  };

  return {
    user,
    firebaseUser,
    loading,
    signIn,
    signUp,
    signInWithGoogle,
    signOut,
    sendVerificationEmail,
    verifyEmail,
    resetPassword,
    isAdmin,
    isMember,
  };
});
