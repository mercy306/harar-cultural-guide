import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, Animated, useWindowDimensions } from 'react-native';

export default function HomeScreen({ navigation }) {
 const [expandedSection, setExpandedSection] = useState(null);
 const { width } = useWindowDimensions();
 const isDesktop = width >= 768;
 
 // Animation values
 const fadeAnim = new Animated.Value(0);
 const slideAnim = new Animated.Value(50);

 useEffect(() => {
   // Start animations when component mounts
   Animated.parallel([
     Animated.timing(fadeAnim, {
       toValue: 1,
       duration: 1000,
       useNativeDriver: true,
     }),
     Animated.timing(slideAnim, {
       toValue: 0,
       duration: 800,
       useNativeDriver: true,
     }),
   ]).start();
 }, []);

 const handleFeaturePress = (screen, index) => {
   // Add a subtle press animation
   Animated.sequence([
     Animated.timing(fadeAnim, {
       toValue: 0.8,
       duration: 100,
       useNativeDriver: true,
     }),
     Animated.timing(fadeAnim, {
       toValue: 1,
       duration: 100,
       useNativeDriver: true,
     }),
   ]).start();
   
   navigation.navigate(screen);
 };

 const features = [
    { title: 'Historic Sites Map', icon: '🗺️', screen: 'Map' },
    { title: 'Cultural Practices', icon: '🎭', screen: 'Culture' },
    { title: 'Traditional Foods', icon: '🍲', screen: 'Foods' },
    { title: 'Harari Language', icon: '📚', screen: 'Language' },
    { title: 'Local Stories', icon: '📖', screen: 'Stories' },
  ];

 return (
    <ScrollView style={styles.container}>
      {/* Traditional Harari Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Welcome to Harar</Text>
        <Text style={styles.subtitle}>Discover the Cultural Heritage of Ethiopia's Historic City</Text>
      </View>

      {/* Hero with Traditional Pattern Border */}
      <Animated.View style={[
        styles.heroWrapper,
        {
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }]
        }
      ]}>
        <View style={styles.heroCard}>
          <Image 
            source={{ uri: 'https://cloudfront-eu-central-1.images.arcpublishing.com/thenational/AWKLZFXLBGFWO3DGPHGPJQ544U.jpg' }} 
          style={[styles.heroImage, isDesktop && styles.heroImageDesktop]}
         resizeMode="cover"
          />
        </View>
      </Animated.View>

      {/* Intro Section */}
      <View style={styles.section}>
        <View style={styles.introCard}>
          <Text style={styles.introTitle}>About Harar</Text>
          <Text style={styles.introText}>
            Harar is a UNESCO World Heritage Site and one of Ethiopia's most culturally significant cities. 
            Known for its ancient walls, colorful markets, rich Islamic heritage, and the famous hyena men, 
            Harar offers a unique glimpse into centuries of tradition and history.
          </Text>
        </View>
      </View>

      {/* Feature Cards - Harari Style */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Explore Features</Text>
        <View style={styles.featureGrid}>
          {features.map((feature, index) => (
            <TouchableOpacity 
              key={index}
          style={[styles.featureCard, isDesktop && styles.featureCardDesktop]}
              onPress={() => handleFeaturePress(feature.screen, index)}
            >
              <View style={styles.featureIconContainer}>
                <Text style={styles.featureIcon}>{feature.icon}</Text>
              </View>
              <Text style={styles.featureTitle}>{feature.title}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Quick Facts */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Facts</Text>
        <View style={styles.factsCard}>
          <View style={styles.factRow}>
            <Text style={styles.factIcon}>📍</Text>
            <View style={styles.factTextContainer}>
              <Text style={styles.factLabel}>Location</Text>
              <Text style={styles.factValue}>Eastern Ethiopia</Text>
            </View>
          </View>
          <View style={styles.divider}></View>
          <View style={styles.factRow}>
            <Text style={styles.factIcon}>🏛️</Text>
            <View style={styles.factTextContainer}>
              <Text style={styles.factLabel}>Founded</Text>
              <Text style={styles.factValue}>7th-10th century</Text>
            </View>
          </View>
          <View style={styles.divider}></View>
          <View style={styles.factRow}>
            <Text style={styles.factIcon}>🧱</Text>
            <View style={styles.factTextContainer}>
              <Text style={styles.factLabel}>Jugol Wall</Text>
              <Text style={styles.factValue}>5km with 5 gates</Text>
            </View>
          </View>
          <View style={styles.divider}></View>
          <View style={styles.factRow}>
            <Text style={styles.factIcon}>🕌</Text>
            <View style={styles.factTextContainer}>
              <Text style={styles.factLabel}>Mosques</Text>
              <Text style={styles.factValue}>82+ within walls</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Harari People - Earth Tone Card */}
      <View style={styles.section}>
        <TouchableOpacity 
          activeOpacity={0.9}
          style={styles.cultureHighlightCard}
        >
          <Image 
            source={{ uri: 'https://aemeromedia.com/storage/2024/07/shewal-scaled-1-1200x675.jpg' }} 
            style={styles.cultureImage}
            resizeMode="cover"
          />
          <View style={styles.cultureContentOverlay}>
            <Text style={styles.cultureHighlightTitle}>The Harari People</Text>
            <Text style={styles.cultureHighlightText}>
              The Harari people are one of the oldest cultural groups in Ethiopia. Their language is{' '}
              <Text style={styles.accentText}>Harari</Text>, also called{' '}
              <Text style={styles.accentText}>Gey Sinan</Text>.
            </Text>
            <View style={styles.statsRow}>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>~25K</Text>
                <Text style={styles.statDescription}>Population</Text>
              </View>
              <View style={styles.statDivider}></View>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>99%</Text>
                <Text style={styles.statDescription}>Muslim</Text>
              </View>
              <View style={styles.statDivider}></View>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>Semitic</Text>
                <Text style={styles.statDescription}>Language</Text>
              </View>
            </View>
          </View>
        </TouchableOpacity>
      </View>

      {/* Timeline - Traditional Colors */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Historical Timeline</Text>
        <View style={styles.timelineCard}>
          <Image 
            source={{ uri: 'https://images.unsplash.com/photo-1572295717955-0e8917e7e4a8?w=600' }} 
            style={styles.timelineHeaderImage}
            resizeMode="cover"
          />
          <View style={styles.timelineContentWrapper}>
            <View style={styles.timelineEvent}>
              <View style={styles.timelineMarker}></View>
              <View style={styles.timelineContent}>
                <Text style={styles.timelineDate}>7th-10th Century</Text>
                <Text style={styles.timelineDescription}>Foundation of Harar</Text>
              </View>
            </View>
            <View style={styles.divider}></View>
            <View style={styles.timelineEvent}>
              <View style={styles.timelineMarker}></View>
              <View style={styles.timelineContent}>
                <Text style={styles.timelineDate}>16th Century</Text>
                <Text style={styles.timelineDescription}>Becomes Emirate</Text>
              </View>
            </View>
            <View style={styles.divider}></View>
            <View style={styles.timelineEvent}>
              <View style={styles.timelineMarker}></View>
              <View style={styles.timelineContent}>
                <Text style={styles.timelineDate}>1560s</Text>
                <Text style={styles.timelineDescription}>Jugol Wall Built</Text>
              </View>
            </View>
            <View style={styles.divider}></View>
            <View style={styles.timelineEvent}>
              <View style={styles.timelineMarker}></View>
              <View style={styles.timelineContent}>
                <Text style={styles.timelineDate}>2006</Text>
                <Text style={styles.timelineDescription}>UNESCO Site</Text>
              </View>
            </View>
          </View>
        </View>
      </View>

      {/* Culture Expandable Cards */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Culture & Traditions</Text>
        
        <TouchableOpacity 
     style={styles.traditionCard}
         onPress={() => setExpandedSection(expandedSection === 'clothing' ? null : 'clothing')}
        >
          <View style={styles.traditionHeader}>
            <View style={styles.traditionIconBox}>
              <Text style={styles.traditionEmoji}>👘</Text>
            </View>
            <Text style={styles.traditionTitle}>Traditional Clothing</Text>
            <Text style={styles.traditionArrow}>{expandedSection === 'clothing' ? '▼' : '▶'}</Text>
          </View>
          {expandedSection === 'clothing' && (
            <View style={styles.traditionContent}>
              <Text style={styles.traditionDetail}>• Women: Colorful dresses with intricate patterns</Text>
              <Text style={styles.traditionDetail}>• Men: White robes (kuta) and turbans</Text>
            </View>
          )}
        </TouchableOpacity>

        <TouchableOpacity 
     style={styles.traditionCard}
         onPress={() => setExpandedSection(expandedSection === 'houses' ? null : 'houses')}
        >
          <View style={styles.traditionHeader}>
            <View style={styles.traditionIconBox}>
              <Text style={styles.traditionEmoji}>🏠</Text>
            </View>
            <Text style={styles.traditionTitle}>Traditional Houses</Text>
            <Text style={styles.traditionArrow}>{expandedSection === 'houses' ? '▼' : '▶'}</Text>
          </View>
          {expandedSection === 'houses' && (
            <View style={styles.traditionContent}>
              <Text style={styles.traditionDetail}>• Mesob (wall baskets)</Text>
              <Text style={styles.traditionDetail}>• Nädaaba (wooden seating)</Text>
              <Text style={styles.traditionDetail}>• Decorated interiors</Text>
            </View>
          )}
        </TouchableOpacity>

        <TouchableOpacity 
     style={styles.traditionCard}
         onPress={() => setExpandedSection(expandedSection === 'marriage' ? null : 'marriage')}
        >
          <View style={styles.traditionHeader}>
            <View style={styles.traditionIconBox}>
              <Text style={styles.traditionEmoji}>💒</Text>
            </View>
            <Text style={styles.traditionTitle}>Marriage Traditions</Text>
            <Text style={styles.traditionArrow}>{expandedSection === 'marriage' ? '▼' : '▶'}</Text>
          </View>
          {expandedSection === 'marriage' && (
            <View style={styles.traditionContent}>
              <Text style={styles.traditionDetail}>1. Family proposal</Text>
              <Text style={styles.traditionDetail}>2. Gifts to bride</Text>
              <Text style={styles.traditionDetail}>3. Nikah contract</Text>
              <Text style={styles.traditionDetail}>4. Celebration feast</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      {/* Festivals - Warm Tiles */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Major Festivals</Text>
        <View style={styles.festivalTiles}>
          <View style={styles.festivalTile}>
            <Image source={{ uri: 'https://images.unsplash.com/photo-1596700095839-81c7c3eaac6d?w=300' }} style={styles.festivalTileImage} resizeMode="cover" />
            <View style={styles.festivalTileOverlay}>
              <Text style={styles.festivalIconLarge}>🌙</Text>
            </View>
            <Text style={styles.festivalTileName}>Eid al-Fitr</Text>
          </View>
          <View style={styles.festivalTile}>
            <Image source={{ uri: 'https://images.unsplash.com/photo-1542665097-f33fd0bb8fa3?w=300' }} style={styles.festivalTileImage} resizeMode="cover" />
            <View style={styles.festivalTileOverlay}>
              <Text style={styles.festivalIconLarge}>🐐</Text>
            </View>
            <Text style={styles.festivalTileName}>Eid al-Adha</Text>
          </View>
          <View style={styles.festivalTile}>
            <Image source={{ uri: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=300' }} style={styles.festivalTileImage} resizeMode="cover" />
            <View style={styles.festivalTileOverlay}>
              <Text style={styles.festivalIconLarge}>⭐</Text>
            </View>
            <Text style={styles.festivalTileName}>Mawlid</Text>
          </View>
          <View style={styles.festivalTile}>
            <Image source={{ uri: 'https://images.unsplash.com/photo-1519817650390-64a93db51149?w=300' }} style={styles.festivalTileImage} resizeMode="cover" />
            <View style={styles.festivalTileOverlay}>
              <Text style={styles.festivalIconLarge}>🙏</Text>
            </View>
            <Text style={styles.festivalTileName}>Ashura</Text>
          </View>
        </View>
      </View>

      {/* Global Community */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Global Community</Text>
        <View style={styles.communityCard}>
          <Text style={styles.communityEmoji}>🌍</Text>
          <Text style={styles.communityTitle}>Harari People Worldwide</Text>
          <View style={styles.regionPills}>
            <View style={styles.regionPill}><Text style={styles.regionPillText}>Africa</Text></View>
            <View style={styles.regionPill}><Text style={styles.regionPillText}>Middle East</Text></View>
            <View style={styles.regionPill}><Text style={styles.regionPillText}>North America</Text></View>
            <View style={styles.regionPill}><Text style={styles.regionPillText}>Europe</Text></View>
          </View>
        </View>
      </View>

      <View style={{ height: 40 }}></View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
 container: {
    flex: 1,
    backgroundColor: '#0A0A0A',
  },
 header: {
    backgroundColor: '#2C1810',
    paddingVertical: 50,
    paddingHorizontal: 25,
    alignItems: 'center',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 12,
  },
 title: {
    fontSize: 42,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 12,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
 subtitle: {
    fontSize: 16,
    color: '#D2B48C',
    textAlign: 'center',
    lineHeight: 24,
    fontWeight: '500',
  },
 heroWrapper: {
    paddingHorizontal: 20,
    marginTop: -25,
  },
 heroCard: {
    borderRadius: 24,
    overflow: 'hidden',
    backgroundColor: '#FFFFFF',
    borderWidth: 0,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 12,
  },
 heroImage: {
    width: '100%',
    height: 220,
  },
 heroImageDesktop: {
    height: 340,
  },
 section: {
    padding: 20,
  },
 introCard: {
    backgroundColor: '#1A1A1A',
    borderRadius: 20,
    padding: 28,
    borderWidth: 0,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
 introTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#8B4513',
    marginBottom: 16,
  },
 introText: {
    fontSize: 16,
    color: '#D2B48C',
    lineHeight: 26,
  },
 sectionTitle: {
    fontSize: 26,
    fontWeight: '700',
    color: '#8B4513',
    marginBottom: 20,
    marginLeft: 5,
  },
 featureGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
 featureCard: {
    width: '48%',
    backgroundColor: '#1A1A1A',
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    borderWidth: 0,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
    alignItems: 'center',
  },
 featureCardDesktop: {
    width: '18.5%',
  },
 featureIconContainer: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#3E2723',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 0,
    shadowColor: '#8B4513',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
 featureIcon: {
    fontSize: 36,
  },
 featureTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#D2B48C',
    textAlign: 'center',
    marginTop: 8,
  },
 factsCard: {
    backgroundColor: '#FFF',
    borderRadius: 15,
    padding: 15,
    borderWidth: 2,
    borderColor: '#DAA520',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },
 factRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
 factIcon: {
    fontSize: 28,
    marginRight: 15,
  },
 factTextContainer: {
    flex: 1,
  },
 factLabel: {
    fontSize: 13,
 color: '#8B4513',
    fontWeight: '600',
    marginBottom: 3,
  },
 factValue: {
    fontSize: 16,
 color: '#5C4033',
    fontWeight: 'bold',
  },
 divider: {
    height: 1,
    backgroundColor: '#F5DEB3', // Wheat
    marginVertical: 5,
  },
 cultureHighlightCard: {
    backgroundColor: '#D2691E', // Chocolate
    borderRadius: 15,
    borderWidth: 3,
    borderColor: '#FFD700', // Gold border
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
    overflow: 'hidden',
  },
 cultureImage: {
    width: '100%',
    height: 180,
  },
 cultureContentOverlay: {
    padding: 20,
  },
 cultureHighlightTitle: {
    fontSize: 26,
    fontWeight: 'bold',
 color: '#FFD700',
    marginBottom: 12,
  },
 cultureHighlightText: {
    fontSize: 15,
 color: '#FFF8DC',
    lineHeight: 23,
  },
 accentText: {
    fontWeight: 'bold',
 color: '#FFE4B5',
  },
 statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 18,
    paddingTop: 18,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.3)',
  },
 statItem: {
    alignItems: 'center',
  },
 statNumber: {
    fontSize: 22,
    fontWeight: 'bold',
 color: '#FFD700',
    marginBottom: 4,
  },
 statDescription: {
    fontSize: 12,
 color: '#FFE4B5',
  },
 statDivider: {
    width: 1,
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
 timelineCard: {
    backgroundColor: '#FFF',
    borderRadius: 15,
    borderWidth: 2,
    borderColor: '#DAA520',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
    overflow: 'hidden',
  },
 timelineHeaderImage: {
    width: '100%',
    height: 140,
  },
 timelineContentWrapper: {
    padding: 15,
  },
 timelineEvent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
 timelineMarker: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#D2691E',
    marginRight: 12,
    borderWidth: 2,
    borderColor: '#8B4513',
  },
 timelineContent: {
    flex: 1,
  },
 timelineDate: {
    fontSize: 13,
 color: '#D2691E',
    fontWeight: 'bold',
    marginBottom: 3,
  },
 timelineDescription: {
    fontSize: 15,
 color: '#5C4033',
  },
 traditionCard: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 10,
    borderWidth: 2,
    borderColor: '#DAA520',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
 traditionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
 traditionIconBox: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FFF8DC',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    borderWidth: 2,
    borderColor: '#D2691E',
  },
 traditionEmoji: {
    fontSize: 24,
  },
 traditionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
 color: '#8B4513',
    flex: 1,
  },
 traditionArrow: {
    fontSize: 18,
 color: '#D2691E',
  },
 traditionContent: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F5DEB3',
    paddingLeft: 60,
  },
 traditionDetail: {
    fontSize: 14,
 color: '#5C4033',
    lineHeight: 22,
    marginBottom: 4,
  },
 festivalTiles: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
 festivalTile: {
    width: '48%',
    backgroundColor: '#FFF',
    borderRadius: 12,
    marginBottom: 10,
    borderWidth: 2,
    borderColor: '#DAA520',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
 festivalTileImage: {
    width: '100%',
    height: 90,
  },
 festivalTileOverlay: {
    position: 'absolute',
    top: 8,
   left: 8,
    width: 45,
    height: 45,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 248, 220, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
 festivalIconLarge: {
    fontSize: 28,
  },
 festivalTileName: {
    fontSize: 15,
    fontWeight: 'bold',
 color: '#8B4513',
  },
 communityCard: {
    backgroundColor: '#FFF',
    borderRadius: 15,
    padding: 22,
    borderWidth: 2,
    borderColor: '#DAA520',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },
 communityEmoji: {
    fontSize: 60,
    marginBottom: 12,
  },
 communityTitle: {
    fontSize: 18,
    fontWeight: 'bold',
 color: '#8B4513',
    marginBottom: 16,
  },
 regionPills: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
 regionPill: {
    backgroundColor: '#FFF8DC',
    paddingHorizontal: 18,
    paddingVertical: 9,
    borderRadius: 20,
    margin: 4,
    borderWidth: 2,
    borderColor: '#D2691E',
  },
 regionPillText: {
    fontSize: 13,
 color: '#8B4513',
    fontWeight: '600',
  },
});
