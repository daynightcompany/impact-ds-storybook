import type { Meta, StoryObj } from '@storybook/react-vite';
import { labelList, type WithLabels } from '../storyLabels';
import { Radiobutton } from './Radiobutton';

const meta = {
  title: 'Impact DS/Radiobutton',
  component: Radiobutton,
  tags: ['autodocs'],
  argTypes: {
    disabled: { control: 'boolean' },
    name: { control: 'text' },
    label: { control: 'boolean' },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Converted from the Figma "Radiobutton" component (node 3386:13813). Group multiple Radiobuttons by giving them the same `name`.',
      },
    },
  },
} satisfies Meta<typeof Radiobutton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Idle: Story = {
  args: { children: 'Label', name: 'story-idle' },
};

export const Checked: Story = {
  args: { children: 'Label', name: 'story-checked', defaultChecked: true },
};

export const Disabled: Story = {
  args: { children: 'Label', name: 'story-disabled', disabled: true },
};

export const DisabledChecked: Story = {
  args: { children: 'Label', name: 'story-disabled-checked', disabled: true, defaultChecked: true },
};

export const NoLabel: Story = {
  args: { name: 'story-no-label', label: false },
};

export const Group: StoryObj<WithLabels<typeof Radiobutton>> = {
  args: { labels: 'Option one, Option two, Option three' },
  argTypes: { labels: { description: 'The labels of the options, separated by commas.' }, children: { table: { disable: true } } },
  render: ({ labels }) => (
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 12 }}>
      {labelList(labels).map((label, index) => (
        <Radiobutton key={`${index}-${label}`} name="story-group" defaultChecked={index === 0}>
          {label}
        </Radiobutton>
      ))}
    </div>
  ),
};

export const AllVariants: Story = {
  args: { children: 'Label' },
  render: ({ children }) => (
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 16 }}>
      <Radiobutton name="v1">{children}</Radiobutton>
      <Radiobutton name="v2" defaultChecked>{children}</Radiobutton>
      <Radiobutton name="v3" disabled>{children}</Radiobutton>
      <Radiobutton name="v4" disabled defaultChecked>{children}</Radiobutton>
    </div>
  ),
};
