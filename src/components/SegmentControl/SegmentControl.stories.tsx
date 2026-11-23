import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { SegmentControl } from './SegmentControl';
import { SegmentItem } from './SegmentItem';
import { Icon } from '../Icon';
import { labelList, type WithLabels } from '../storyLabels';

type SegmentArgs = WithLabels<typeof SegmentControl>;

const VALUES = ['one', 'two', 'three', 'four'];

/** One segment for each of the comma-separated `labels`; the values are one, two, three, four. */
const segments = (labels: string, disabledIndex?: number) =>
  labelList(labels).map((label, index) => (
    <SegmentItem key={`${index}-${label}`} value={VALUES[index] ?? `item-${index + 1}`} disabled={index === disabledIndex ? true : undefined}>
      {label}
    </SegmentItem>
  ));

const meta = {
  title: 'Impact DS/Segment control',
  component: SegmentControl,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'select', options: ['M', 'L'] },
    disabled: { control: 'boolean' },
    labels: { description: 'The labels of the segments, separated by commas.' },
  },
  args: { onValueChange: fn(), labels: 'Day, Week, Month, Year' },
  render: ({ labels, ...args }: SegmentArgs) => (
    <SegmentControl key={labels} {...args}>
      {segments(labels)}
    </SegmentControl>
  ),
  parameters: {
    docs: {
      description: {
        component:
          'Converted from the Figma "Segment control" component set (node 9587:3615), built on "Base/SwitchButton" 9587:3563. Source of truth for variants: Figma. M has small corners and S segments, L is taller and rounded with M segments; the selected segment is a white pill. The Items slot is the children: put one `SegmentItem` per segment. It is a radio group: Tab enters it once and the arrow keys move and select. `value` / `defaultValue` match the `value` of a SegmentItem. Figma has no hover or disabled state: an unselected segment fills on hover like a Tab/Secondary, and disabled fades to 30%. Where the space is narrower than the control, the segments wrap onto a second row. Use the Breakpoint switch in the toolbar to see the Mobile values.',
      },
    },
  },
} satisfies Meta<SegmentArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Medium: Story = {
  args: { size: 'M', defaultValue: 'one', 'aria-label': 'View' },
};

export const Large: Story = {
  args: { size: 'L', defaultValue: 'one', 'aria-label': 'View' },
};

export const WithIcons: Story = {
  args: { size: 'M', defaultValue: 'light', 'aria-label': 'Theme' },
  argTypes: { labels: { table: { disable: true } } },
  render: ({ labels: _labels, ...args }) => (
    <SegmentControl {...args}>
      <SegmentItem value="light" aria-label="Light">
        <Icon name="sun" />
      </SegmentItem>
      <SegmentItem value="dark" aria-label="Dark">
        <Icon name="moon" />
      </SegmentItem>
    </SegmentControl>
  ),
};

export const WithDisabledSegment: Story = {
  args: { size: 'M', defaultValue: 'one', 'aria-label': 'View' },
  render: ({ labels, ...args }) => (
    <SegmentControl key={labels} {...args}>
      {segments(labels, 2)}
    </SegmentControl>
  ),
};

export const Disabled: Story = {
  args: { size: 'M', defaultValue: 'one', disabled: true, 'aria-label': 'View' },
};

function ControlledDemo() {
  const [value, setValue] = useState('week');
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 16, justifyItems: 'start' }}>
      <SegmentControl size="L" value={value} onValueChange={setValue} aria-label="Range">
        <SegmentItem value="day">Day</SegmentItem>
        <SegmentItem value="week">Week</SegmentItem>
        <SegmentItem value="month">Month</SegmentItem>
      </SegmentControl>
      <span style={{ fontSize: 14 }}>Selected: {value}</span>
    </div>
  );
}

export const Controlled: Story = {
  argTypes: { labels: { table: { disable: true } } },
  render: () => <ControlledDemo />,
};

export const AllVariants: Story = {
  args: { labels: 'Segment, Segment, Segment, Segment' },
  parameters: {
    // Snapshot both breakpoint modes so a Mobile regression is caught too.
    chromatic: {
      modes: {
        desktop: { breakpoint: 'desktop' },
        mobile: { breakpoint: 'mobile' },
      },
    },
  },
  render: ({ labels }) => (
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 24, justifyItems: 'start' }}>
      {(['M', 'L'] as const).map((size) => (
        <div key={size} style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 12, justifyItems: 'start' }}>
          <span style={{ fontSize: 12, color: '#888' }}>Size {size}</span>
          <SegmentControl size={size} defaultValue="one" aria-label={`Size ${size}`}>
            {segments(labels)}
          </SegmentControl>
          <SegmentControl size={size} defaultValue="three" aria-label={`Size ${size}, third selected`}>
            {segments(labels)}
          </SegmentControl>
          <SegmentControl size={size} defaultValue="one" disabled aria-label={`Size ${size}, disabled`}>
            {segments(labels)}
          </SegmentControl>
        </div>
      ))}
    </div>
  ),
};
