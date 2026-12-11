import React from 'react';
import { Box, Button, Column, Row, Text } from '@expo/ui/jetpack-compose';
import {
  background,
  cornerRadius,
  fillMaxSize,
  fillMaxWidth,
  padding,
} from '@expo/ui/jetpack-compose/modifiers';
import { Widget } from 'expo-widgets';

export interface WidgetSlideItem {
  kind: 'BRIEF' | 'ADVISORY';
  severity: string;
  category: string;
  sourceName: string;
  title: string;
  summary: string;
  publishedAt: string;
  deepLink: string;
}

export interface SecuBuzzWidgetProps {
  slides: WidgetSlideItem[];
  activeIndex: number;
}

const INITIAL_PROPS: SecuBuzzWidgetProps = {
  slides: [
    {
      kind: 'BRIEF',
      severity: 'HIGH',
      category: 'SECURITY',
      sourceName: 'SecuBuzz',
      title: 'Open SecuBuzz to sync latest threat briefs and advisories',
      summary: 'Tap to launch SecuBuzz and load the latest 60-word cybersecurity briefs.',
      publishedAt: '',
      deepLink: 'secubuzz://',
    },
  ],
  activeIndex: 0,
};

const SecuBuzzWidgetLayout = (props: SecuBuzzWidgetProps) => {
  'widget';
  const slides = props.slides && props.slides.length > 0 ? props.slides : INITIAL_PROPS.slides;
  const total = slides.length;
  const currentIdx = ((props.activeIndex ?? 0) % total + total) % total;
  const current = slides[currentIdx] ?? slides[0];

  const severityColor =
    current.severity === 'CRITICAL'
      ? '#EF4444'
      : current.severity === 'HIGH'
        ? '#F59E0B'
        : '#4CC9F0';

  const formatShortTime = (iso?: string) => {
    if (!iso) return 'Just now';
    const ms = Date.parse(iso);
    if (Number.isNaN(ms)) return 'Just now';
    const diffMin = Math.max(0, Math.floor((Date.now() - ms) / 60000));
    if (diffMin < 1) return 'Just now';
    if (diffMin < 60) return `${diffMin}m ago`;
    const diffHr = Math.floor(diffMin / 60);
    if (diffHr < 24) return `${diffHr}h ago`;
    return `${Math.floor(diffHr / 24)}d ago`;
  };

  const titleLen = current.title?.length ?? 0;
  const titleFontSize =
    titleLen <= 55 ? 17 : titleLen <= 85 ? 16 : titleLen <= 115 ? 15 : 14;
  const summaryMaxLines = titleLen <= 45 ? 6 : titleLen <= 75 ? 4 : 3;

  return (
    <Box
      modifiers={[fillMaxSize(), background('#0B0F14'), cornerRadius(18), padding(14, 14, 14, 14)]}
    >
      <Button {...({ label: 'open_story' } as any)} onClick={() => ({})}>
        <Column modifiers={[fillMaxWidth(), padding(0, 0, 0, 26)]} verticalArrangement={{ spacedBy: 6 }}>
          <Row modifiers={[fillMaxWidth()]} horizontalArrangement={{ spacedBy: 6 }} verticalAlignment="center">
            <Text style={{ fontSize: 11, fontWeight: 'bold' }} color={severityColor}>
              {current.severity}
            </Text>
            <Text style={{ fontSize: 10, fontWeight: '600' }} color="#4CC9F0">
              {`· ${current.category}`}
            </Text>
            <Text style={{ fontSize: 10 }} color="#94A3B8">
              {`· ${formatShortTime(current.publishedAt)}`}
            </Text>
          </Row>

          <Text style={{ fontSize: titleFontSize, fontWeight: '600' }} color="#F8FAFC">
            {current.title}
          </Text>

          {current.summary ? (
            <Text maxLines={summaryMaxLines} style={{ fontSize: 13 }} color="#94A3B8">
              {current.summary}
            </Text>
          ) : null}
        </Column>
      </Button>

      <Box modifiers={[fillMaxSize()]} contentAlignment="bottomStart">
        <Text style={{ fontSize: 10, fontWeight: 'bold' }} color="#4CC9F0">
          SecuBuzz
        </Text>
      </Box>

      <Box modifiers={[fillMaxSize()]} contentAlignment="bottomEnd">
        <Row horizontalArrangement={{ spacedBy: 2 }} verticalAlignment="center">
          {slides.map((_, idx) => (
            <Button key={`dot-${idx}`} onClick={() => ({ activeIndex: idx })}>
              <Row modifiers={[padding(6, 4, 6, 4)]} verticalAlignment="center">
                <Text
                  style={{ fontSize: idx === currentIdx ? 11 : 9 }}
                  color={idx === currentIdx ? '#4CC9F0' : '#475569'}
                >
                  ●
                </Text>
              </Row>
            </Button>
          ))}
        </Row>
      </Box>
    </Box>
  );
};

let radarWidget: Widget<SecuBuzzWidgetProps> | null = null;
try {
  radarWidget = new Widget<SecuBuzzWidgetProps>('SecuBuzzRadarWidget', SecuBuzzWidgetLayout, INITIAL_PROPS);
} catch {
  // Safe no-op in Expo Go or environments without native ExpoWidgets
}

export function updateSecuBuzzWidget(props: SecuBuzzWidgetProps): void {
  try {
    radarWidget?.updateSnapshot(props);
  } catch {
    // Safe no-op
  }
}
