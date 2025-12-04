import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  Image,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, images } from '../../assets';
import { activeopacity } from '../../constants';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { loginUser } from '../../store/slices/authSlice';
import { styles } from './LoginScreen.styles';

const LoginScreen: React.FC = () => {
  const dispatch = useAppDispatch();
  const { isLoading, error, isAuthenticated } = useAppSelector(
    state => state.auth,
  );

  const [email, setEmail] = useState('testpracticaluser001@mailinator.com');
  const [password, setPassword] = useState('Test@123');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please enter email and password');
      return;
    }

    try {
      const result = await dispatch(loginUser({ email, password })).unwrap();
      Alert.alert('Success', 'Login successful!');
      // Navigation will be handled automatically by auth state
    } catch (err: any) {
      Alert.alert('Login Failed', err || 'Something went wrong');
    }
  };

  // Common Input Component
  const renderInput = (
    label: string,
    value: string,
    onChangeText: (text: string) => void,
    placeholder: string,
    isPassword: boolean = false,
  ) => (
    <>
      <Text style={styles.inputLabel}>{label}</Text>
      <View style={styles.inputWrapper}>
        <TextInput
          style={[styles.input, isPassword && styles.inputWithIcon]}
          placeholder={placeholder}
          placeholderTextColor={colors.black40}
          keyboardType={isPassword ? 'default' : 'email-address'}
          autoCapitalize="none"
          secureTextEntry={isPassword && !showPassword}
          value={value}
          onChangeText={onChangeText}
        />
        {isPassword && (
          <TouchableOpacity
            activeOpacity={activeopacity}
            onPress={() => setShowPassword(!showPassword)}
            style={styles.eyeButton}
          >
            <Image source={images.Eye} style={styles.eyeIcon} />
          </TouchableOpacity>
        )}
      </View>
    </>
  );

  return (
    <View style={styles.container}>
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <SafeAreaView edges={['top']} style={styles.safeArea}>
          <Image style={styles.logo} source={images.logo} />
          <Image style={styles.galleryIcon} source={images.galleryicon} />
        </SafeAreaView>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.content}>
            {/* Email Input */}
            {renderInput('Email', email, setEmail, 'email@email.com', false)}

            {/* Password Input */}
            {renderInput('Password', password, setPassword, 'Password', true)}

            {/* Forgot Password */}
            <TouchableOpacity
              activeOpacity={activeopacity}
              style={styles.forgotPassword}
            >
              <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
            </TouchableOpacity>

            {/* Sign In Button */}
            <TouchableOpacity
              activeOpacity={activeopacity}
              onPress={handleLogin}
              style={styles.signInButton}
            >
              {isLoading ? (
                <ActivityIndicator color={colors.white} />
              ) : (
                <Text style={styles.signInButtonText}>Sign In</Text>
              )}
            </TouchableOpacity>

            {/* Sign Up Link */}
            <View style={styles.signUpContainer}>
              <Text style={styles.signUpText}>Not a member? </Text>
              <TouchableOpacity activeOpacity={activeopacity}>
                <Text style={styles.signUpLink}>Sign Up Here</Text>
              </TouchableOpacity>
            </View>

            {/* Divider */}
            <View style={styles.dividerContainer}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>or Sign In with:</Text>
              <View style={styles.dividerLine} />
            </View>

            {/* Social Login Buttons */}
            <View style={styles.socialContainer}>
              <TouchableOpacity activeOpacity={activeopacity}>
                <Image source={images.google} />
              </TouchableOpacity>
              <TouchableOpacity activeOpacity={activeopacity}>
                <Image source={images.apple} />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.facebookButton}
                activeOpacity={activeopacity}
              >
                <Image source={images.facebook} />
              </TouchableOpacity>
            </View>

            {/* Enter as Guest */}
            <TouchableOpacity
              activeOpacity={activeopacity}
              style={styles.guestButton}
            >
              <Text style={styles.guestButtonText}>Enter as Guest</Text>
            </TouchableOpacity>

            {/* Error Message */}
            {error && <Text style={styles.errorText}>{error}</Text>}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

export default LoginScreen;
