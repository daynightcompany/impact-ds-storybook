import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ChipGroup } from './ChipGroup';
import { Chip } from '../Chip/Chip';
import { labelList, type WithLabels } from '../storyLabels';

type ChipGroupArgs = WithLabels<typeof ChipGroup>;

const TOPICS = ['Design', 'Engineering', 'Research', 'Marketing', 'Operations', 'Finance', 'Legal', 'Support'];

const meta = {
  title: 'Impact DS/Chip group',
  component: ChipGroup,
  tags: ['autodocs'],
  argTypes: { labels: { description: 'The labels of the chips, separated by commas.' } },
  args: { labels: TOPICS.join(', ') },
  render: ({ labels }: ChipGroupArgs) => <FilterChipsDemo key={labels} topics={labelList(labels)} />,
  parameters: {
    docs: {
      description: {
        component:
          'Converted from the Figma "Chip group" component (node 9587:4156). A wrapping row of chips, spacing/button/2xs apart in both directions. The group only lays out; selection is up to the app, as the stories show.',
      },
    },
  },
} satisfies Meta<ChipGroupArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

function FilterChipsDemo({ topics }: { topics: string[] }) {
  const [selected, setSelected] = useState<string[]>(topics.slice(0, 1));
  const toggle = (topic: string) =>
    setSelected((prev) => (prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic]));
  return (
    <div style={{ maxWidth: 420 }}>
      <ChipGroup aria-label="Topics">
        {topics.map((topic, index) => (
          <Chip key={`${index}-${topic}`} selected={selected.includes(topic)} onClick={() => toggle(topic)}>
            {topic}
          </Chip>
        ))}
      </ChipGroup>
    </div>
  );
}

function RemovableChipsDemo({ topics }: { topics: string[] }) {
  const [items, setItems] = useState(topics);
  return (
    <div style={{ maxWidth: 420 }}>
      <ChipGroup aria-label="Selected topics">
        {items.map((topic) => (
          <Chip
            key={topic}
            icon="Trailing Close"
            selected
            closeLabel={`Remove ${topic}`}
            onClose={() => setItems((prev) => prev.filter((t) => t !== topic))}
          >
            {topic}
          </Chip>
        ))}
      </ChipGroup>
    </div>
  );
}

/** Multiple selection: chips toggle independently. */
export const FilterChips: Story = {};

/** Removable chips: the close icon drops the chip from the list. */
export const RemovableChips: Story = {
  args: { labels: TOPICS.slice(0, 5).join(', ') },
  render: ({ labels }) => <RemovableChipsDemo key={labels} topics={labelList(labels)} />,
};

export const ExtraLarge: Story = {
  render: ({ labels }) => (
    <div style={{ maxWidth: 520 }}>
      <ChipGroup aria-label="Topics">
        {labelList(labels).map((topic, i) => (
          <Chip key={`${i}-${topic}`} size="XL" selected={i === 1}>
            {topic}
          </Chip>
        ))}
      </ChipGroup>
    </div>
  ),
};
