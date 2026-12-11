import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform, useWindowDimensions } from 'react-native';
import SafeImage from './SafeImage';

export default function EditorialHero({
  headlineSans,
  headlineSerif,
  lead,
  ctaText,
  onCtaPress,
  badgeTop = 'HARAR',
  badgeBottom = '2006',
  backImage,
  frontImage,
  edgeImage,
  backIcon = '🏛️',
  frontIcon = '✨',
}) {
  const { width } = useWindowDimensions();
  const isDesktop = width >= 768;
  const serifFont = Platform.OS === 'web' ? 'Georgia, "Times New Roman", serif' : 'serif';

  return (
    <View style={[styles.heroSplit, isDesktop && styles.heroSplitDesktop]}>
      <View style={[styles.heroLeft, isDesktop && styles.heroLeftDesktop]}>
        <Text style={[styles.heroHeadlineSans, isDesktop && styles.heroHeadlineSansDesktop]}>
          {headlineSans}
        </Text>
        <Text
          style={[
            styles.heroHeadlineSerif,
            isDesktop && styles.heroHeadlineSerifDesktop,
            { fontFamily: serifFont },
          ]}
        >
          {headlineSerif}
        </Text>
        <Text style={styles.heroLead}>{lead}</Text>
        {ctaText ? (
          <TouchableOpacity onPress={onCtaPress} activeOpacity={0.7}>
            <Text style={styles.heroLink}>{ctaText}</Text>
          </TouchableOpacity>
        ) : null}
      </View>

      {isDesktop && (
        <View style={styles.heritageBadge}>
          <Text style={styles.heritageBadgeTop}>{badgeTop}</Text>
          <Text style={styles.heritageBadgeYear}>{badgeBottom}</Text>
        </View>
      )}

      <View style={[styles.heroRight, isDesktop && styles.heroRightDesktop]}>
        <View style={[styles.galleryCollage, isDesktop && styles.galleryCollageDesktop]}>
          <View style={[styles.photoBackWrap, isDesktop && styles.photoBackWrapDesktop]}>
            <SafeImage
              uri={backImage}
              style={styles.collageImage}
              fallbackIcon={backIcon}
            />
          </View>
          <View style={[styles.photoFrontWrap, isDesktop && styles.photoFrontWrapDesktop]}>
            <SafeImage
              uri={frontImage}
              style={styles.collageImage}
              fallbackIcon={frontIcon}
            />
          </View>
        </View>
        {isDesktop && edgeImage ? (
          <View style={styles.edgePeekWrap}>
            <SafeImage uri={edgeImage} style={styles.collageImage} hideOnError />
          </View>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  heroSplit: {
    width: '100%',
    flexDirection: 'column',
  },
  heroSplitDesktop: {
    flexDirection: 'row',
    minHeight: 460,
    position: 'relative',
  },
  heroLeft: {
    backgroundColor: '#B27456',
    paddingHorizontal: 28,
    paddingVertical: 36,
    justifyContent: 'center',
  },
  heroLeftDesktop: {
    width: '42%',
    paddingHorizontal: 52,
    paddingVertical: 54,
  },
  heroHeadlineSans: {
    fontSize: 30,
    fontWeight: '900',
    color: '#1C1917',
    lineHeight: 34,
    letterSpacing: -0.5,
  },
  heroHeadlineSansDesktop: {
    fontSize: 38,
    lineHeight: 42,
  },
  heroHeadlineSerif: {
    fontSize: 30,
    fontWeight: '400',
    color: '#1C1917',
    lineHeight: 36,
    marginBottom: 20,
  },
  heroHeadlineSerifDesktop: {
    fontSize: 38,
    lineHeight: 44,
  },
  heroLead: {
    fontSize: 15,
    color: '#2A221E',
    lineHeight: 23,
    marginBottom: 20,
    maxWidth: 420,
  },
  heroLink: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1C1917',
    textDecorationLine: 'underline',
  },
  heritageBadge: {
    position: 'absolute',
    left: '42%',
    top: 42,
    marginLeft: -36,
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#1C1917',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 6,
  },
  heritageBadgeTop: {
    fontSize: 9,
    fontWeight: '800',
    color: '#F0C27B',
    letterSpacing: 1,
  },
  heritageBadgeYear: {
    fontSize: 14,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  heroRight: {
    backgroundColor: '#C7BCB4',
    padding: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroRightDesktop: {
    width: '58%',
    padding: 40,
    position: 'relative',
  },
  galleryCollage: {
    width: '100%',
    height: 260,
    position: 'relative',
  },
  galleryCollageDesktop: {
    maxWidth: 540,
    height: 380,
  },
  photoBackWrap: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '68%',
    height: '68%',
    overflow: 'hidden',
    backgroundColor: '#A89B92',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 16,
    elevation: 6,
  },
  photoBackWrapDesktop: {
    width: '62%',
    height: '66%',
  },
  photoFrontWrap: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: '66%',
    height: '72%',
    overflow: 'hidden',
    backgroundColor: '#8D7F75',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.24,
    shadowRadius: 20,
    elevation: 10,
  },
  photoFrontWrapDesktop: {
    width: '58%',
    height: '72%',
    right: 24,
  },
  edgePeekWrap: {
    position: 'absolute',
    right: 0,
    top: 20,
    bottom: 20,
    width: 60,
    overflow: 'hidden',
    backgroundColor: '#A89B92',
  },
  collageImage: {
    width: '100%',
    height: '100%',
  },
});
