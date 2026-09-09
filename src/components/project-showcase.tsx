import { Image } from 'expo-image';
import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { ExternalLink } from '@/components/external-link';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Fonts, MaxContentWidth, Spacing } from '@/constants/theme';
import type { Project, ProjectMedia } from '@/data/projects';
import { useTheme } from '@/hooks/use-theme';

const accent = '#e8b04a';
const cyan = '#7bd7d3';

const projectImages: Record<string, number> = {
  'prototype-presentation.jpg': require('@/assets/images/projects/prototype-presentation.jpg'),
  'closed-prototype.jpeg': require('@/assets/images/projects/closed-prototype.jpeg'),
  'open-prototype.jpeg': require('@/assets/images/projects/open-prototype.jpeg'),
  'aurarankQuestion.png': require('@/assets/images/projects/aurarankQuestion.png'),
  'aurarankResult.png': require('@/assets/images/projects/aurarankResult.png'),
};

function MediaSlot({ media, compact }: { media?: ProjectMedia[]; compact?: boolean }) {
  const theme = useTheme();
  const mediaItems = media?.length ? media : [undefined];
  const [activeIndex, setActiveIndex] = useState(0);
  const activeMedia = mediaItems[activeIndex];
  const kind = activeMedia?.kind ?? 'image';
  const label = activeMedia?.label ?? (kind === 'video' ? 'Video slot ready' : 'Project image slot');
  const imageSource = activeMedia?.source ? projectImages[activeMedia.source] : undefined;
  const hasMultipleMedia = mediaItems.length > 1;

  const showPrevious = () => {
    setActiveIndex((currentIndex) => (currentIndex - 1 + mediaItems.length) % mediaItems.length);
  };

  const showNext = () => {
    setActiveIndex((currentIndex) => (currentIndex + 1) % mediaItems.length);
  };

  return (
    <ThemedView type="backgroundElement" style={[styles.mediaSlot, compact && styles.mediaSlotCompact]}>
      {kind === 'image' && imageSource ? (
        <Image source={imageSource} contentFit="cover" style={styles.mediaImage} accessibilityLabel={label} />
      ) : (
        <>
          <View style={[styles.mediaCrosshair, { borderColor: theme.border }]}>
            <SymbolView
              name={kind === 'video' ? 'play.rectangle' : 'photo'}
              size={compact ? 22 : 28}
              tintColor={accent}
            />
          </View>
          <ThemedText type="smallBold" style={styles.mediaLabel}>
            {label}
          </ThemedText>
          <ThemedText type="small" themeColor="textSecondary" style={styles.mediaHint}>
            {activeMedia?.source ? 'Add this file to the project image map' : `Add ${kind} in the project catalog`}
          </ThemedText>
        </>
      )}
      {hasMultipleMedia && (
        <>
          <Pressable
            accessibilityLabel="Previous project media"
            onPress={showPrevious}
            style={[styles.carouselButton, styles.carouselButtonPrevious]}>
            <SymbolView name="chevron.left" size={18} tintColor={theme.text} />
          </Pressable>
          <Pressable
            accessibilityLabel="Next project media"
            onPress={showNext}
            style={[styles.carouselButton, styles.carouselButtonNext]}>
            <SymbolView name="chevron.right" size={18} tintColor={theme.text} />
          </Pressable>
          <ThemedView type="backgroundElement" style={styles.carouselCounter}>
            <ThemedText type="code" style={styles.carouselCounterText}>
              {activeIndex + 1} / {mediaItems.length}
            </ThemedText>
          </ThemedView>
        </>
      )}
    </ThemedView>
  );
}

function TagList({ tags }: { tags: string[] }) {
  return (
    <View style={styles.tagList}>
      {tags.map((tag) => (
        <ThemedView key={tag} type="backgroundSelected" style={styles.tag}>
          <ThemedText type="small" style={styles.tagText}>
            {tag}
          </ThemedText>
        </ThemedView>
      ))}
    </View>
  );
}

function ProjectCard({ project, index, compact }: { project: Project; index: number; compact?: boolean }) {
  return (
    <ThemedView type="backgroundElement" style={[styles.card, compact && styles.cardCompact]}>
      <View style={styles.cardTopline}>
        <ThemedText type="code" style={styles.index}>
          {String(index + 1).padStart(2, '0')}
        </ThemedText>
        <ThemedText type="small" themeColor="textSecondary" style={styles.category}>
          {project.category}
        </ThemedText>
      </View>

      <MediaSlot media={project.media} compact={compact} />

      <View style={styles.cardBody}>
        <ThemedText type={compact ? 'subtitle' : 'title'} style={styles.projectTitle}>
          {project.title}
        </ThemedText>
        <ThemedText themeColor="textSecondary" style={styles.description}>
          {project.description}
        </ThemedText>
        <View style={styles.highlightRow}>
          <View style={styles.highlightRule} />
          <ThemedText style={styles.highlight}>{project.highlight}</ThemedText>
        </View>
        <TagList tags={project.tags} />

        {project.links?.map((link) => (
          <ExternalLink key={link.href} href={link.href} asChild>
            <Pressable style={({ pressed }) => [styles.link, pressed && styles.pressed]}>
              <ThemedText type="smallBold" style={styles.linkText}>
                {link.label}
              </ThemedText>
              <SymbolView name="arrow.up.right" size={14} tintColor={cyan} />
            </Pressable>
          </ExternalLink>
        ))}
      </View>
    </ThemedView>
  );
}

export function PortfolioShowcase({
  eyebrow,
  title,
  intro,
  projects,
  compact = false,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  projects: Project[];
  compact?: boolean;
}) {
  const theme = useTheme();

  return (
    <View style={styles.showcase}>
      <View style={styles.header}>
        <ThemedText type="code" style={styles.eyebrow}>
          {'// '}{eyebrow}
        </ThemedText>
        <ThemedText type="title" style={styles.pageTitle}>
          {title}
        </ThemedText>
        <ThemedText themeColor="textSecondary" style={styles.intro}>
          {intro}
        </ThemedText>
        <View style={[styles.signal, { backgroundColor: theme.border }]}>
          <View style={styles.signalActive} />
          <ThemedText type="small" themeColor="textSecondary">
            SYSTEM STATUS / OPEN TO OPPORTUNITY
          </ThemedText>
        </View>
      </View>

      <View style={styles.projectList}>
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} compact={compact} />
        ))}
      </View>

      <ThemedText type="code" themeColor="textSecondary" style={styles.footerNote}>
        MORE BUILDS IN THE PIPELINE
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  showcase: {
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    paddingHorizontal: Spacing.four,
    paddingBottom: Spacing.six,
  },
  header: {
    paddingTop: Spacing.six,
    paddingBottom: Spacing.five,
    gap: Spacing.three,
  },
  eyebrow: {
    color: accent,
    letterSpacing: 1.5,
  },
  pageTitle: {
    maxWidth: 720,
    fontFamily: Fonts.sans,
    fontWeight: '700',
    letterSpacing: 0,
  },
  intro: {
    maxWidth: 620,
    fontSize: 17,
    lineHeight: 27,
  },
  signal: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.three,
    borderWidth: 1,
    borderColor: '#314047',
  },
  signalActive: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: cyan,
  },
  projectList: {
    gap: Spacing.five,
  },
  card: {
    borderWidth: 1,
    borderColor: '#29363d',
    padding: Spacing.three,
    gap: Spacing.three,
  },
  cardCompact: {
    padding: Spacing.three,
  },
  cardTopline: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  index: {
    color: accent,
  },
  category: {
    flex: 1,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  mediaSlot: {
    minHeight: 220,
    aspectRatio: 16 / 8,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#314047',
    borderStyle: 'dashed',
    gap: Spacing.two,
  },
  mediaSlotCompact: {
    minHeight: 150,
    aspectRatio: 16 / 7,
  },
  mediaImage: {
    width: '100%',
    height: '100%',
  },
  carouselButton: {
    position: 'absolute',
    top: '50%',
    width: 40,
    height: 40,
    marginTop: -20,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(11, 17, 20, 0.86)',
    borderWidth: 1,
    borderColor: '#536267',
  },
  carouselButtonPrevious: {
    left: Spacing.two,
  },
  carouselButtonNext: {
    right: Spacing.two,
  },
  carouselCounter: {
    position: 'absolute',
    right: Spacing.two,
    bottom: Spacing.two,
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.one,
    backgroundColor: 'rgba(11, 17, 20, 0.86)',
  },
  carouselCounterText: {
    color: '#d9e5e4',
  },
  mediaCrosshair: {
    width: 58,
    height: 58,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mediaLabel: {
    color: '#d9e5e4',
  },
  mediaHint: {
    fontFamily: Fonts.mono,
    fontSize: 11,
  },
  cardBody: {
    gap: Spacing.three,
  },
  projectTitle: {
    fontWeight: '700',
    lineHeight: 38,
  },
  description: {
    fontSize: 16,
    lineHeight: 25,
  },
  highlightRow: {
    flexDirection: 'row',
    gap: Spacing.three,
    alignItems: 'flex-start',
  },
  highlightRule: {
    width: 3,
    minHeight: 28,
    backgroundColor: accent,
  },
  highlight: {
    flex: 1,
    color: '#d9e5e4',
    fontWeight: '600',
  },
  tagList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.two,
  },
  tag: {
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.one,
    borderWidth: 1,
    borderColor: '#3a464c',
  },
  tagText: {
    color: '#b9c8c7',
    fontFamily: Fonts.mono,
    fontSize: 11,
  },
  link: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    borderBottomWidth: 1,
    borderBottomColor: cyan,
    paddingBottom: Spacing.one,
  },
  linkText: {
    color: cyan,
  },
  pressed: {
    opacity: 0.65,
  },
  footerNote: {
    textAlign: 'center',
    marginTop: Spacing.six,
    letterSpacing: 1.2,
  },
});
