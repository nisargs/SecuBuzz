import React from 'react';
import { Column, Row, Text } from '@expo/ui/jetpack-compose';
import { background, clickable, cornerRadius, fillMaxSize, fillMaxWidth, padding } from '@expo/ui/jetpack-compose/modifiers';
import { Widget } from 'expo-widgets';

export interface SecuBuzzWidgetProps {
  criticalCount: number;
  kevCount: number;
  topBriefTitle: string;
  topBriefSeverity: string;
  topBriefSource: string;
  topKevCve: string;
  topKevProduct: string;
  updatedAt: string;
}

const INITIAL_PROPS: SecuBuzzWidgetProps = {
  criticalCount: 0,
  kevCount: 0,
  topBriefTitle: 'Open SecuBuzz to sync latest threat briefs',
  topBriefSeverity: 'HIGH',
  topBriefSource: 'SecuBuzz',
  topKevCve: '',
  topKevProduct: '',
  updatedAt: '',
};

const SecuBuzzWidgetLayout = (props: SecuBuzzWidgetProps) => {
  'widget';
  const severityColor =
    props.topBriefSeverity === 'CRITICAL'
      ? '#EF4444'
      : props.topBriefSeverity === 'HIGH'
        ? '#F59E0B'
        : '#4CC9F0';

  const formatShortTime = (iso?: string) => {
    if (!iso) return 'Just now';
    const ms = Date.parse(iso);
    if (Number.isNaN(ms)) return iso;
    const diffMin = Math.max(0, Math.floor((Date.now() - ms) / 60000));
    if (diffMin < 1) return 'Just now';
    if (diffMin < 60) return `${diffMin}m ago`;
    const diffHr = Math.floor(diffMin / 60);
    if (diffHr < 24) return `${diffHr}h ago`;
    return `${Math.floor(diffHr / 24)}d ago`;
  };

  const titleLen = props.topBriefTitle?.length ?? 0;
  const titleFontSize =
    titleLen <= 55 ? 16 : titleLen <= 85 ? 14 : titleLen <= 115 ? 13 : 12;

  return (
    <Column
      modifiers={[fillMaxSize(), background('#0B0F14'), cornerRadius(18), padding(14, 14, 14, 14), clickable(() => {})]}
      verticalArrangement="spaceBetween"
    >
      <Row modifiers={[fillMaxWidth()]} horizontalArrangement={{ spacedBy: 8 }} verticalAlignment="center">
        <Text style={{ fontSize: 11, fontWeight: 'bold' }} color={severityColor}>
          {props.topBriefSeverity}
        </Text>
        <Text style={{ fontSize: 11 }} color="#94A3B8">
          {`·  ${formatShortTime(props.updatedAt)}`}
        </Text>
      </Row>

      <Text style={{ fontSize: titleFontSize, fontWeight: '600' }} color="#F8FAFC">
        {props.topBriefTitle}
      </Text>

      <Text style={{ fontSize: 10, fontWeight: 'bold' }} color="#4CC9F0">
        SecuBuzz
      </Text>
    </Column>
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
