import type { Meta, StoryObj } from '@storybook/react-vite';
import { Checkbox } from './Checkbox';

const meta = {
  title: 'Impact DS/Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
  argTypes: {
    disabled: { control: 'boolean' },
    defaultChecked: { control: 'boolean' },
    label: { control: 'boolean' },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Converted from the Figma "Checkbox" component (node 3304:10132). Built on a real native input.',
      },
    },
  },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Idle: Story = {
  args: { children: 'Label' },
};

export const Checked: Story = {
  args: { children: 'Label', defaultChecked: true },
};

export const Disabled: Story = {
  args: { children: 'Label', disabled: true },
};

export const DisabledChecked: Story = {
  args: { children: 'Label', disabled: true, defaultChecked: true },
};

export const NoLabel: Story = {
  args: { label: false },
};

export const AllVariants: Story = {
  args: { children: 'Label' },
  render: ({ children }) => (
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 16 }}>
      <Checkbox>{children}</Checkbox>
      <Checkbox defaultChecked>{children}</Checkbox>
      <Checkbox disabled>{children}</Checkbox>
      <Checkbox disabled defaultChecked>{children}</Checkbox>
    </div>
  ),
};
