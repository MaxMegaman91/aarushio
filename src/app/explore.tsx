import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PortfolioShowcase } from '@/components/project-showcase';
import { BottomTabInset } from '@/constants/theme';
import { sideProjects } from '@/data/projects';

export default function TabTwoScreen() {
  return (
    <ScrollView style={styles.scrollView} contentContainerStyle={styles.contentContainer}>
      <SafeAreaView>
        <PortfolioShowcase
          eyebrow="Side projects"
          title="Small builds. Sharp edges."
          intro="A field log of experiments in networking, automation, scraping, device control, and playful interfaces."
          projects={sideProjects}
          compact
        />
      </SafeAreaView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    paddingBottom: BottomTabInset,
  },
});
