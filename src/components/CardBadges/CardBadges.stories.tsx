import type { Meta, StoryObj } from '@storybook/react-vite';
import { CardBadges } from './CardBadges';
import { CellList } from '../CellList/CellList';
import { Divider } from '../Divider/Divider';
import { ListCard } from '../ListCard/ListCard';
import { labelList, type WithLabels } from '../storyLabels';

type CardBadgesArgs = WithLabels<typeof CardBadges>;

/** One row for each of the comma-separated labels, with a Divider between the rows. */
const rows = (labels: string) =>
  labelList(labels).flatMap((label, index) => [
    ...(index ? [<Divider key={`divider-${index}`} aria-hidden="true" />] : []),
    <CellList key={`row-${index}`}>{label}</CellList>,
  ]);

const meta = {
  title: 'Impact DS/Card badges',
  component: CardBadges,
  tags: ['autodocs'],
  argTypes: { labels: { description: 'The labels of the rows of each list, separated by commas.' } },
  args: { labels: 'Title, Title, Title' },
  render: ({ labels, ...args }: CardBadgesArgs) => (
    <CardBadges {...args}>
      <ListCard>{rows(labels)}</ListCard>
      <ListCard>{rows(labels)}</ListCard>
    </CardBadges>
  ),
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Converted from the Figma "Card/Badges" component (node 9587:7828) in the SMAL Impact Design System file. Source of truth for variants: Figma. A centered row of two `ListCard`s (without the top container), spacing/2xs apart, on the area behind them: a surface/primary band in these stories, as in the Figma frame. The cards share the row equally, each between 310 and 640 wide (so 1284 wide in two columns of 640 in the Figma frame, which is 1824 wide), and go one under the other when the row is too narrow for two. It is not the `CardBadge` strip, which is a single line of text along the top of a card. The spacing and the cards follow the breakpoint tokens, so Mobile is smaller (use the Breakpoint switch in the toolbar).',
      },
    },
  },
  decorators: [
    (Story) => (
      <div style={{ padding: 24, background: 'var(--theme-color-surface-primary)' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<CardBadgesArgs>;

export default meta;
type Story = StoryObj<CardBadgesArgs>;

/** Figma default: two lists of three rows. */
export const Default: Story = {};

/** At a narrow width the two lists go one under the other. */
export const Narrow: Story = {
  decorators: [
    (Story) => (
      <div style={{ width: 375, maxWidth: '100%' }}>
        <Story />
      </div>
    ),
  ],
};

/** Desktop and Mobile are both snapshotted. */
export const AllVariants: Story = {
  parameters: {
    chromatic: {
      modes: {
        desktop: { breakpoint: 'desktop' },
        mobile: { breakpoint: 'mobile' },
      },
    },
  },
};
