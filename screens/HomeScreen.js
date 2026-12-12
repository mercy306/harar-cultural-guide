import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  Platform,
  useWindowDimensions,
} from 'react-native';
import SafeImage from '../components/SafeImage';

export default function HomeScreen({ navigation }) {
  const [expandedSection, setExpandedSection] = useState(null);
  const { width } = useWindowDimensions();
  // Keep app-style stacked layout inside the 720px app shell instead of wide website split columns
  const isDesktop = false;

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 700,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const features = [
    {
      title: 'Historic Sites Map',
      screen: 'Map',
      desc: 'Walk the Jugol walls, gates, and mosques.',
      image: 'https://aemeromedia.com/storage/2024/05/8225043655_c4714d409b_b-1200x900.jpg',
    },
    {
      title: 'Cultural Practices',
      screen: 'Culture',
      desc: 'Coffee ceremonies, weaving, and living rituals.',
      image: 'https://aemeromedia.com/storage/2024/05/Harari-Culture.jpg',
    },
    {
      title: 'Traditional Foods',
      screen: 'Foods',
      desc: 'Spiced stews, sambusa, and Harari tea.',
      image: 'https://live.staticflickr.com/5219/5402008189_5a619a00c3_b.jpg',
    },
    {
      title: 'Harari Language',
      screen: 'Language',
      desc: 'Phrases, grammar, and Gey Sinan audio.',
      image: 'https://aemeromedia.com/storage/2024/07/shewal-scaled-1-1200x675.jpg',
    },
    {
      title: 'Local Stories',
      screen: 'Stories',
      desc: 'Legends of the hyena men and Rimbaud.',
      image: 'https://www.historyhit.com/app/uploads/2020/11/shutterstock_Harar-Walls-1.jpg',
    },
  ];

  const serifFont = Platform.OS === 'web' ? 'Georgia, "Times New Roman", serif' : 'serif';

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
      {/* El Zanjon-inspired Split Editorial Hero */}
      <Animated.View
        style={[
          styles.heroSplit,
          isDesktop && styles.heroSplitDesktop,
          { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
        ]}
      >
        <View style={[styles.heroLeft, isDesktop && styles.heroLeftDesktop]}>
          <Text style={[styles.heroHeadlineSans, isDesktop && styles.heroHeadlineSansDesktop]}>
            JOURNEY INTO THE ANCIENT ORIGINS
          </Text>
          <Text
            style={[
              styles.heroHeadlineSerif,
              isDesktop && styles.heroHeadlineSerifDesktop,
              { fontFamily: serifFont },
            ]}
          >
            OF HARAR JUGOL
          </Text>

          <Text style={styles.heroLead}>
            The walled alleys of Harar connect centuries of Islamic scholarship, vibrant markets, and living folklore at Ethiopia's most storied UNESCO heritage city.
          </Text>

          <TouchableOpacity onPress={() => navigation.navigate('Map')} activeOpacity={0.7}>
            <Text style={styles.heroLink}>Explore Historic Sites</Text>
          </TouchableOpacity>
        </View>

        {isDesktop && (
          <View style={styles.heritageBadge}>
            <Text style={styles.heritageBadgeTop}>UNESCO</Text>
            <Text style={styles.heritageBadgeYear}>2006</Text>
          </View>
        )}

        <View style={[styles.heroRight, isDesktop && styles.heroRightDesktop]}>
          <View style={[styles.galleryCollage, isDesktop && styles.galleryCollageDesktop]}>
            <View style={[styles.photoBackWrap, isDesktop && styles.photoBackWrapDesktop]}>
              <SafeImage
                uri="https://cloudfront-eu-central-1.images.arcpublishing.com/thenational/AWKLZFXLBGFWO3DGPHGPJQ544U.jpg"
                style={styles.collageImage}
                fallbackIcon="🏰"
              />
            </View>
            <View style={[styles.photoFrontWrap, isDesktop && styles.photoFrontWrapDesktop]}>
              <SafeImage
                uri="https://upload.wikimedia.org/wikipedia/commons/a/a9/The_Hyena_Man_of_Harar.jpg"
                style={styles.collageImage}
                fallbackIcon="🐺"
              />
            </View>
          </View>
          {isDesktop && (
            <View style={styles.edgePeekWrap}>
              <SafeImage
                uri="https://aemeromedia.com/storage/2024/05/8225043655_c4714d409b_b-1200x900.jpg"
                style={styles.collageImage}
                hideOnError
              />
            </View>
          )}
        </View>
      </Animated.View>

      {/* Editorial About Spread (Cream Canvas, No Card Box) */}
      <View style={styles.bandCream}>
        <View style={[styles.bandInner, isDesktop && styles.editorialSpreadDesktop]}>
          <View style={isDesktop ? styles.spreadLeft : styles.spreadFull}>
            <Text style={styles.eyebrow}>HERITAGE OVERVIEW</Text>
            <Text style={[styles.editorialHeading, { fontFamily: serifFont }]}>
              A Living Museum Behind Ancient Walls
            </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Stories')} activeOpacity={0.7}>
              <Text style={styles.underlinedAction}>Read Local Stories</Text>
            </TouchableOpacity>
          </View>
          <View style={isDesktop ? styles.spreadRight : styles.spreadFull}>
            <Text style={styles.editorialBody}>
              Harar is a UNESCO World Heritage Site and one of Ethiopia's most culturally significant cities. Known for its 16th-century Jugol walls, 82 historic mosques, colorful spice markets, and the famous hyena men, Harar preserves over a millennium of living tradition.
            </Text>
            <View style={styles.editorialRuleRow}>
              <View style={styles.editorialMetric}>
                <Text style={[styles.metricValue, { fontFamily: serifFont }]}>82</Text>
                <Text style={styles.metricLabel}>HISTORIC MOSQUES</Text>
              </View>
              <View style={styles.editorialMetric}>
                <Text style={[styles.metricValue, { fontFamily: serifFont }]}>5</Text>
                <Text style={styles.metricLabel}>ANCIENT GATES</Text>
              </View>
              <View style={styles.editorialMetric}>
                <Text style={[styles.metricValue, { fontFamily: serifFont }]}>2006</Text>
                <Text style={styles.metricLabel}>UNESCO SITE</Text>
              </View>
            </View>
          </View>
        </View>
      </View>

      {/* Editorial Photo Chapters (Warm Stone Band) */}
      <View style={styles.bandStone}>
        <View style={styles.bandInner}>
          <Text style={styles.eyebrowDark}>CURATED CHAPTERS</Text>
          <Text style={[styles.bandHeading, { fontFamily: serifFont }]}>Explore Harar</Text>
          <View style={[styles.chapterGrid, isDesktop && styles.chapterGridDesktop]}>
            {features.map((feature, index) => (
              <TouchableOpacity
                key={feature.screen}
                style={[styles.chapterItem, isDesktop && styles.chapterItemDesktop]}
                onPress={() => navigation.navigate(feature.screen)}
                activeOpacity={0.85}
              >
                <SafeImage
                  uri={feature.image}
                  style={styles.chapterImage}
                  hideOnError
                />
                <View style={styles.chapterMeta}>
                  <Text style={styles.chapterIndex}>0{index + 1}</Text>
                  <Text style={[styles.chapterTitle, { fontFamily: serifFont }]}>
                    {feature.title}
                  </Text>
                  <Text style={styles.chapterDesc}>{feature.desc}</Text>
                  <Text style={styles.chapterLink}>Explore →</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>

      {/* Split Editorial Feature: The Harari People & Chronology */}
      <View style={styles.bandTerracotta}>
        <View style={[styles.bandInner, isDesktop && styles.editorialSpreadDesktop]}>
          <View style={isDesktop ? styles.spreadLeft : styles.spreadFull}>
            <Text style={styles.eyebrowDark}>GEY SINAN • CHRONOLOGY</Text>
            <Text style={[styles.editorialHeading, { fontFamily: serifFont }]}>
              The Harari People & Timeline
            </Text>
            <Text style={styles.editorialBodyDark}>
              The Harari people are one of Ethiopia's oldest cultural communities, speaking Harari (Gey Sinan) and stewarding a continuous urban heritage spanning over 1,000 years.
            </Text>
          </View>
          <View style={isDesktop ? styles.spreadRight : styles.spreadFull}>
            {[
              { date: '7TH–10TH CENTURY', desc: 'Foundation of Harar as an Islamic center' },
              { date: '16TH CENTURY', desc: 'Rises as the Emirate of Harar' },
              { date: '1560S', desc: 'Jugol fortified wall & five gates constructed' },
              { date: '2006', desc: 'Inscribed as a UNESCO World Heritage Site' },
            ].map((ev) => (
              <View key={ev.date} style={styles.timelineRow}>
                <Text style={styles.timelineDate}>{ev.date}</Text>
                <Text style={[styles.timelineDesc, { fontFamily: serifFont }]}>{ev.desc}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>

      {/* Living Traditions Accordion on Cream */}
      <View style={styles.bandCream}>
        <View style={styles.bandInner}>
          <Text style={styles.eyebrow}>LIVING HERITAGE</Text>
          <Text style={[styles.bandHeading, { fontFamily: serifFont }]}>Culture & Traditions</Text>

          {[
            {
              key: 'clothing',
              title: 'Traditional Clothing',
              details: ['Women: Colorful dresses with intricate patterns', 'Men: White robes (kuta) and turbans'],
            },
            {
              key: 'houses',
              title: 'Traditional Houses (Gey Gar)',
              details: ['Mesob (handwoven wall baskets)', 'Nädaaba (raised seating platforms)', 'Natural-pigment interior decor'],
            },
            {
              key: 'marriage',
              title: 'Marriage Traditions',
              details: ['Family proposal & blessings', 'Traditional gifts to the bride', 'Nikah contract & celebration feast'],
            },
          ].map((item) => (
            <TouchableOpacity
              key={item.key}
              style={styles.accordionRow}
              onPress={() => setExpandedSection(expandedSection === item.key ? null : item.key)}
              activeOpacity={0.75}
            >
              <View style={styles.accordionHeader}>
                <Text style={[styles.accordionTitle, { fontFamily: serifFont }]}>{item.title}</Text>
                <Text style={styles.accordionToggle}>{expandedSection === item.key ? '−' : '+'}</Text>
              </View>
              {expandedSection === item.key && (
                <View style={styles.accordionBody}>
                  {item.details.map((line, i) => (
                    <Text key={i} style={styles.accordionDetail}>— {line}</Text>
                  ))}
                </View>
              )}
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Visitor Essentials Band */}
      <View style={styles.bandStone}>
        <View style={styles.bandInner}>
          <Text style={styles.eyebrowDark}>PLAN YOUR VISIT</Text>
          <Text style={[styles.bandHeading, { fontFamily: serifFont }]}>Visitor Essentials</Text>
          <View style={[styles.essentialsGrid, isDesktop && styles.essentialsGridDesktop]}>
            {[
              {
                num: '01',
                title: 'Best Time to Visit',
                text: 'October to March offers mild, dry weather ideal for walking Jugol’s narrow alleys and attending evening hyena feedings.',
              },
              {
                num: '02',
                title: 'Getting Around Jugol',
                text: 'The walled old city is best explored on foot. Local guides at the main gates help navigate the 368 historic alleyways.',
              },
              {
                num: '03',
                title: 'Respectful Etiquette',
                text: 'Dress modestly when visiting mosques, ask permission before photographing locals, and use your right hand for greetings and dining.',
              },
              {
                num: '04',
                title: 'Evening Traditions',
                text: 'Arrive near Assum or Erer Gate just after dusk (around 6:30 PM) to witness the centuries-old hyena feeding ritual.',
              },
            ].map((item) => (
              <View key={item.num} style={[styles.essentialItem, isDesktop && styles.essentialItemDesktop]}>
                <Text style={styles.chapterIndex}>{item.num}</Text>
                <Text style={[styles.essentialTitle, { fontFamily: serifFont }]}>{item.title}</Text>
                <Text style={styles.essentialText}>{item.text}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>

      {/* Espresso Footer Band */}
      <View style={styles.bandEspresso}>
        <View style={styles.bandInnerCenter}>
          <Text style={styles.eyebrowGold}>GLOBAL DIASPORA</Text>
          <Text style={[styles.espressoTitle, { fontFamily: serifFont }]}>
            Harari People Worldwide
          </Text>
          <View style={styles.regionPills}>
            {['Africa', 'Middle East', 'North America', 'Europe'].map((region) => (
              <View key={region} style={styles.regionPill}>
                <Text style={styles.regionPillText}>{region}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAF7F4',
  },
  scrollContent: {
    paddingBottom: 0,
  },
  heroSplit: {
    width: '100%',
    flexDirection: 'column',
  },
  heroSplitDesktop: {
    flexDirection: 'row',
    minHeight: 540,
    position: 'relative',
  },
  heroLeft: {
    backgroundColor: '#B27456',
    paddingHorizontal: 28,
    paddingVertical: 40,
    justifyContent: 'center',
  },
  heroLeftDesktop: {
    width: '42%',
    paddingHorizontal: 52,
    paddingVertical: 64,
  },
  heroHeadlineSans: {
    fontSize: 32,
    fontWeight: '900',
    color: '#1C1917',
    lineHeight: 36,
    letterSpacing: -0.5,
  },
  heroHeadlineSansDesktop: {
    fontSize: 42,
    lineHeight: 46,
  },
  heroHeadlineSerif: {
    fontSize: 32,
    fontWeight: '400',
    color: '#1C1917',
    lineHeight: 38,
    marginBottom: 24,
  },
  heroHeadlineSerifDesktop: {
    fontSize: 42,
    lineHeight: 48,
  },
  heroLead: {
    fontSize: 15,
    color: '#2A221E',
    lineHeight: 23,
    marginBottom: 22,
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
    top: 48,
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
    fontSize: 10,
    fontWeight: '800',
    color: '#F0C27B',
    letterSpacing: 1,
  },
  heritageBadgeYear: {
    fontSize: 15,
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
    padding: 48,
    position: 'relative',
  },
  galleryCollage: {
    width: '100%',
    height: 280,
    position: 'relative',
  },
  galleryCollageDesktop: {
    maxWidth: 580,
    height: 430,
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
    top: 24,
    bottom: 24,
    width: 64,
    overflow: 'hidden',
    backgroundColor: '#A89B92',
  },
  collageImage: {
    width: '100%',
    height: '100%',
  },
  bandCream: {
    backgroundColor: '#FAF7F4',
    paddingVertical: 56,
    paddingHorizontal: 28,
  },
  bandStone: {
    backgroundColor: '#D6CCC3',
    paddingVertical: 56,
    paddingHorizontal: 28,
  },
  bandTerracotta: {
    backgroundColor: '#B27456',
    paddingVertical: 56,
    paddingHorizontal: 28,
  },
  bandEspresso: {
    backgroundColor: '#1C1917',
    paddingVertical: 52,
    paddingHorizontal: 28,
  },
  bandInner: {
    width: '100%',
    maxWidth: 1180,
    alignSelf: 'center',
  },
  bandInnerCenter: {
    width: '100%',
    maxWidth: 1180,
    alignSelf: 'center',
    alignItems: 'center',
  },
  editorialSpreadDesktop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 48,
  },
  spreadLeft: {
    width: '40%',
  },
  spreadRight: {
    width: '55%',
  },
  spreadFull: {
    width: '100%',
    marginBottom: 24,
  },
  eyebrow: {
    fontSize: 11,
    fontWeight: '800',
    color: '#B27456',
    letterSpacing: 1.8,
    marginBottom: 10,
  },
  eyebrowDark: {
    fontSize: 11,
    fontWeight: '800',
    color: '#1C1917',
    letterSpacing: 1.8,
    marginBottom: 10,
    opacity: 0.75,
  },
  eyebrowGold: {
    fontSize: 11,
    fontWeight: '800',
    color: '#F0C27B',
    letterSpacing: 1.8,
    marginBottom: 10,
  },
  editorialHeading: {
    fontSize: 34,
    color: '#1C1917',
    lineHeight: 40,
    marginBottom: 20,
  },
  bandHeading: {
    fontSize: 32,
    color: '#1C1917',
    marginBottom: 28,
  },
  underlinedAction: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1C1917',
    textDecorationLine: 'underline',
  },
  editorialBody: {
    fontSize: 16,
    color: '#4A423C',
    lineHeight: 27,
    marginBottom: 28,
  },
  editorialBodyDark: {
    fontSize: 16,
    color: '#2A221E',
    lineHeight: 26,
  },
  editorialRuleRow: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#D6CCC3',
    paddingTop: 22,
    gap: 32,
  },
  editorialMetric: {
    minWidth: 90,
  },
  metricValue: {
    fontSize: 28,
    color: '#1C1917',
  },
  metricLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: '#786D65',
    letterSpacing: 1.2,
    marginTop: 4,
  },
  chapterGrid: {
    width: '100%',
  },
  chapterGridDesktop: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 20,
  },
  chapterItem: {
    width: '100%',
    backgroundColor: '#FAF7F4',
    marginBottom: 20,
    overflow: 'hidden',
  },
  chapterItemDesktop: {
    width: '18.3%',
    marginBottom: 0,
  },
  chapterImage: {
    width: '100%',
    height: 150,
  },
  chapterMeta: {
    padding: 16,
  },
  chapterIndex: {
    fontSize: 10,
    fontWeight: '800',
    color: '#B27456',
    letterSpacing: 1.2,
    marginBottom: 6,
  },
  chapterTitle: {
    fontSize: 18,
    color: '#1C1917',
    marginBottom: 6,
  },
  chapterDesc: {
    fontSize: 13,
    color: '#5C5048',
    lineHeight: 19,
    marginBottom: 12,
  },
  chapterLink: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1C1917',
    textDecorationLine: 'underline',
  },
  timelineRow: {
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(28, 25, 23, 0.22)',
    paddingVertical: 16,
  },
  timelineDate: {
    fontSize: 11,
    fontWeight: '800',
    color: '#1C1917',
    letterSpacing: 1.4,
    marginBottom: 4,
    opacity: 0.75,
  },
  timelineDesc: {
    fontSize: 19,
    color: '#1C1917',
  },
  accordionRow: {
    borderTopWidth: 1,
    borderTopColor: '#D6CCC3',
    paddingVertical: 20,
  },
  accordionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  accordionTitle: {
    fontSize: 22,
    color: '#1C1917',
  },
  accordionToggle: {
    fontSize: 24,
    color: '#B27456',
    fontWeight: '400',
  },
  accordionBody: {
    marginTop: 12,
    paddingLeft: 8,
  },
  accordionDetail: {
    fontSize: 15,
    color: '#4A423C',
    lineHeight: 24,
  },
  essentialsGrid: {
    width: '100%',
  },
  essentialsGridDesktop: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 20,
  },
  essentialItem: {
    width: '100%',
    backgroundColor: '#FAF7F4',
    padding: 22,
    marginBottom: 16,
  },
  essentialItemDesktop: {
    width: '23.3%',
    marginBottom: 0,
  },
  essentialTitle: {
    fontSize: 19,
    color: '#1C1917',
    marginBottom: 8,
  },
  essentialText: {
    fontSize: 14,
    color: '#4A423C',
    lineHeight: 21,
  },
  espressoTitle: {
    fontSize: 28,
    color: '#FAF7F4',
    marginBottom: 20,
    textAlign: 'center',
  },
  regionPills: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 10,
  },
  regionPill: {
    borderWidth: 1,
    borderColor: '#B27456',
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 999,
  },
  regionPillText: {
    color: '#FAF7F4',
    fontSize: 13,
    fontWeight: '600',
  },
});
