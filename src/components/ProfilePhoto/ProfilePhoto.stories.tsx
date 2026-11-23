import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { ProfilePhoto } from './ProfilePhoto';

const meta = {
  title: 'Impact DS/Profile photo',
  component: ProfilePhoto,
  tags: ['autodocs'],
  argTypes: {
    adjustment: { control: 'select', options: ['add', 'edit'] },
    pressed: { control: 'boolean' },
    type: { control: 'select', options: ['Icon', 'Initials', 'Image'] },
    size: { control: { type: 'number', min: 48, max: 200, step: 4 } },
  },
  args: { onClick: fn(), 'aria-label': 'Change profile photo' },
  parameters: {
    docs: {
      description: {
        component:
          'Converted from the Figma "Profile Photo" component set (node 9587:3436) in the SMAL Impact Design System file: a large Avatar with a round action badge at its bottom-right corner. Adjustment is `add` (a plus, for a missing photo) or `edit` (a pencil). The whole thing is one button; hovering or pressing it (the Figma prototype goes to Pressed on both, ease in over 300ms) greys the photo like the Avatar\'s Pressed state and moves the badge to the hover colour. Use `pressed` to show that look statically.',
      },
    },
  },
} satisfies Meta<typeof ProfilePhoto>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { adjustment: 'add' },
};

export const Edit: Story = {
  args: { adjustment: 'edit' },
};

export const Pressed: Story = {
  args: { adjustment: 'add', pressed: true },
};

export const WithImagePlaceholder: Story = {
  name: 'With image placeholder',
  args: { adjustment: 'edit', type: 'Image' },
};

export const WithInitials: Story = {
  args: { adjustment: 'edit', type: 'Initials', children: 'DN' },
};

export const AllVariants: Story = {
  args: { children: 'DN' },
  parameters: {
    chromatic: {
      modes: {
        desktop: { breakpoint: 'desktop' },
        mobile: { breakpoint: 'mobile' },
      },
    },
  },
  render: ({ children }) => (
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 24 }}>
      {(['add', 'edit'] as const).map((adjustment) => (
        <div key={adjustment} style={{ display: 'flex', flexWrap: 'wrap', gap: 32, alignItems: 'center' }}>
          <span style={{ width: 70, fontSize: 12, color: '#888' }}>{adjustment}</span>
          <ProfilePhoto adjustment={adjustment} aria-label="Change profile photo" />
          <ProfilePhoto adjustment={adjustment} pressed aria-label="Change profile photo (pressed)" />
          <ProfilePhoto adjustment={adjustment} type="Image" aria-label="Change profile photo" />
          <ProfilePhoto adjustment={adjustment} type="Initials" aria-label="Change profile photo">
            {children}
          </ProfilePhoto>
        </div>
      ))}
    </div>
  ),
};
