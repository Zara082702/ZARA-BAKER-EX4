import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { Button, Platform, StyleSheet } from 'react-native';

import { HelloWave } from '@/components/hello-wave';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function HomeScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/partial-react-logo.png')}
          style={styles.reactLogo}
        />
      }>
      
      <ThemedView style={styles.titleContainer}>
        <ThemedText style={styles.mainTitle}>
          Welcome!
        </ThemedText>
        <HelloWave />
      </ThemedView>

      
      <EnhancedStepContainer>
        <ThemedText type="subtitle" style={styles.customFont}>Step 4: Image Manipulation</ThemedText>
        <ThemedText>
          Test your new React Native feature here! Rotate and flip images.
        </ThemedText>
        <Link href="/manipulator" asChild>
          <Button title="Go to Image Editor" color="#4630EB" />
        </Link>
      </EnhancedStepContainer>

     
      <EnhancedStepContainer>
        <ThemedText type="subtitle" style={styles.customFont}>Step 1: Try it</ThemedText>
        <ThemedText>
          Edit <ThemedText type="defaultSemiBold">app/(tabs)/index.tsx</ThemedText> to see changes.
          Press{' '}
          <ThemedText type="defaultSemiBold">
            {Platform.select({
              ios: 'cmd + d',
              android: 'cmd + m',
              web: 'F12',
            })}
          </ThemedText>{' '}
          to open developer tools.
        </ThemedText>
      </EnhancedStepContainer>

      
      <EnhancedStepContainer>
        <Link href="/modal">
          <ThemedText type="subtitle">Step 2: Explore</ThemedText>
        </Link>
        <ThemedText>
          {`Tap the Explore tab to learn more about what's included in this starter app.`}
        </ThemedText>
      </EnhancedStepContainer>

      
      <EnhancedStepContainer>
        <ThemedText type="subtitle">Step 3: Get a fresh start</ThemedText>
        <ThemedText>
          {`When you're ready, run `}
          <ThemedText type="defaultSemiBold">npm run reset-project</ThemedText> to get a fresh{' '}
          <ThemedText type="defaultSemiBold">app</ThemedText> directory.
        </ThemedText>
      </EnhancedStepContainer>
      
    </ParallaxScrollView>
  );
}


function EnhancedStepContainer({ children }: { children: React.ReactNode }) {
  return <ThemedView style={styles.stepContainer}>{children}</ThemedView>;
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 20,
  },
  mainTitle: {
    fontFamily: 'Inter-Black',
    fontSize: 30,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 20, 
    paddingHorizontal: 10,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
  customFont: {
    fontFamily: 'Inter-Black',
  },
});
