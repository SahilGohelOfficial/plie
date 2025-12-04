import { StyleSheet, ImageStyle, TextStyle, ViewStyle } from 'react-native';
import { colors, fonts } from '../../assets';
import { getHeight, getWidth, ScreenSize } from '../../constants';

type Styles = {
  container: ViewStyle;
  listBackground: ViewStyle;
  flatListContent: ViewStyle;
  loadingContainer?: ViewStyle;
  eventCard: ViewStyle;
  eventImage: ImageStyle;
  eventContent: ViewStyle;
  titleRow: ViewStyle;
  titleText: TextStyle;
  arrowIcon: ImageStyle;
  metaRow: ViewStyle;
  dateText: TextStyle;
  priceText: TextStyle;
  locationText: TextStyle;
  bottomRow: ViewStyle;
  tagList: ViewStyle;
  tagPill: ViewStyle;
  tagText: TextStyle;
  actionRow: ViewStyle;
  actionIcon: ImageStyle;
  headerSafeArea: ViewStyle;
  helloText: TextStyle;
  subtitleText: TextStyle;
  emptyContainer: ViewStyle;
  emptyTitle: TextStyle;
  emptySubtitle: TextStyle;
};

export const styles = StyleSheet.create<Styles>({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  listBackground: {
    flex: 1,
    backgroundColor: colors.TabBgGrey,
  },
  flatListContent: {
    marginTop: getHeight(30),
  },
  eventCard: {
    flexDirection: 'row',
    marginHorizontal: getWidth(10),
    backgroundColor: colors.white,
    borderRadius: 8,
  },
  eventImage: {
    height: 80,
    width: 80,
    borderRadius: 4,
    marginLeft: getWidth(10),
    marginVertical: getHeight(10),
  },
  eventContent: {
    marginLeft: getWidth(8),
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  titleText: {
    fontFamily: fonts.GothicA1.SemiBold,
    fontSize: 16,
    lineHeight: 16,
    color: colors.blacktitel,
    marginTop: getHeight(12),
    flex: 1,
  },
  arrowIcon: {
    height: 24,
    width: 24,
    resizeMode: 'contain',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: getHeight(5),
    marginRight: getWidth(9),
  },
  dateText: {
    fontFamily: fonts.GothicA1.Medium,
    fontSize: 12,
    lineHeight: 12,
    color: colors.green,
  },
  priceText: {
    fontFamily: fonts.GothicA1.Medium,
    fontSize: 11,
    lineHeight: 11,
    color: colors.grey,
    marginTop: getHeight(5),
  },
  locationText: {
    fontFamily: fonts.GothicA1.Regular,
    fontSize: 11,
    lineHeight: 11,
    color: colors.grey,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: getHeight(6),
    marginBottom: getHeight(10),
  },
  tagList: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    flexWrap: 'wrap',
  },
  tagPill: {
    backgroundColor: colors.lightskyblue,
    borderRadius: 25,
    marginRight: getWidth(4),
    marginBottom: getHeight(4),
  },
  tagText: {
    fontFamily: fonts.GothicA1.Regular,
    fontSize: 12,
    lineHeight: 12,
    color: colors.blacktitel,
    marginHorizontal: getWidth(8),
    marginVertical: getHeight(4),
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionIcon: {
    height: 24,
    width: 24,
    resizeMode: 'contain',
    marginRight: getWidth(10),
  },
  headerSafeArea: {
    marginTop: getHeight(30),
    marginLeft: getWidth(16),
    marginBottom: getHeight(20),
  },
  helloText: {
    fontFamily: fonts.GothicA1.SemiBold,
    fontSize: 26,
    lineHeight: 26,
    color: colors.black,
  },
  subtitleText: {
    fontFamily: fonts.GothicA1.Regular,
    fontSize: 16,
    lineHeight: 16,
    color: colors.black40,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: ScreenSize.screenHeight / 3.5,
  },
  emptyTitle: {
    fontFamily: fonts.GothicA1.SemiBold,
    fontSize: 26,
    lineHeight: 26,
    color: colors.black,
    marginBottom: getHeight(8),
  },
  emptySubtitle: {
    fontFamily: fonts.GothicA1.Regular,
    fontSize: 11,
    lineHeight: 11,
    color: colors.black40,
  },
});
