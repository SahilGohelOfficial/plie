import { StyleSheet } from 'react-native';
import { colors, fonts } from '../../assets';
import { getHeight, getWidth } from '../../constants';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  keyboardView: {
    flex: 1,
  },
  safeArea: {
    backgroundColor: '#00000020',
  },
  logo: {
    alignSelf: 'center',
    marginTop: getHeight(20),
    marginBottom: getHeight(110),
  },
  galleryIcon: {
    alignSelf: 'center',
    marginBottom: getHeight(68),
  },
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    flex: 1,
    backgroundColor: colors.white,
    paddingHorizontal: getWidth(46),
    paddingTop: getHeight(36),
  },
  inputLabel: {
    fontFamily: fonts.GothicA1.Regular,
    fontSize: 16,
    lineHeight: 26,
    color: colors.black,
    marginBottom: getHeight(5),
  },
  inputWrapper: {
    position: 'relative',
  },
  input: {
    fontFamily: fonts.GothicA1.Regular,
    fontSize: 16,
    lineHeight: 16,
    color: colors.black,
    borderWidth: 0,
    marginBottom: getHeight(15),
    paddingVertical: getHeight(12),
    paddingHorizontal: getWidth(16),
    borderRadius: 8,
    backgroundColor: colors.white,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 2,
  },
  inputWithIcon: {
    paddingRight: getWidth(50),
  },
  eyeButton: {
    position: 'absolute',
    right: 16,
    top: 9,
    padding: 4,
  },
  eyeIcon: {
    width: 16,
    height: 16,
    tintColor: '#999999',
  },
  forgotPassword: {
    alignSelf: 'flex-end',
    marginBottom: getHeight(27),
  },
  forgotPasswordText: {
    fontFamily: fonts.GothicA1.Regular,
    fontSize: 12,
    color: colors.grey,
    marginTop: getHeight(-9),
  },
  signInButton: {
    backgroundColor: colors.btngreen,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: getHeight(15),
    alignSelf: 'flex-end',
  },
  signInButtonText: {
    fontFamily: fonts.GothicA1.SemiBold,
    fontSize: 16,
    color: colors.white,
    marginHorizontal: getWidth(24),
    marginVertical: getHeight(8),
  },
  signUpContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: getHeight(64),
    alignSelf: 'flex-end',
  },
  signUpText: {
    fontFamily: fonts.GothicA1.Regular,
    fontSize: 12,
    color: colors.black,
  },
  signUpLink: {
    fontFamily: fonts.GothicA1.Regular,
    fontSize: 12,
    color: colors.black,
    textDecorationLine: 'underline',
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: getHeight(30),
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#4F4F4F',
  },
  dividerText: {
    fontFamily: fonts.GothicA1.Regular,
    fontSize: 12,
    color: '#4F4F4F',
    marginHorizontal: getWidth(16),
  },
  socialContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 20,
    marginBottom: getHeight(25),
  },
  facebookButton: {
    marginTop: getHeight(8),
  },
  guestButton: {
    alignSelf: 'flex-end',
    marginBottom: getHeight(20),
  },
  guestButtonText: {
    fontFamily: fonts.GothicA1.Regular,
    fontSize: 12,
    color: colors.grey,
  },
  errorText: {
    fontFamily: fonts.GothicA1.Regular,
    fontSize: 14,
    color: 'red',
    textAlign: 'center',
    marginBottom: getHeight(20),
  },
});
