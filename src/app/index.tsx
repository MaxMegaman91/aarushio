import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PortfolioShowcase } from '@/components/project-showcase';
import { BottomTabInset } from '@/constants/theme';
import { featuredProjects } from '@/data/projects';

export default function HomeScreen() {
  return (
    <ScrollView style={styles.scrollView} contentContainerStyle={styles.contentContainer}>
      <SafeAreaView>
        <PortfolioShowcase
          eyebrow="Featured projects"
          title="Built for the real world. Tuned for the curious."
          intro="A working portfolio of hardware, software, and systems experiments that turn technical problems into tangible results."
          projects={featuredProjects}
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
