import { type ComponentProps, useId, useRef, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { userEvent, within } from 'storybook/test';
import { Popover, type PopoverPlacement } from './Popover';
import { Button } from '../Button/Button';

const meta = {
  title: 'Impact DS/Popover',
  component: Popover,
  tags: ['autodocs'],
  argTypes: {
    placement: {
      control: 'select',
      options: [
        'bottom-start',
        'bottom',
        'bottom-end',
        'top-start',
        'top',
        'top-end',
        'right-start',
        'right',
        'right-end',
        'left-start',
        'left',
        'left-end',
      ],
    },
    offset: { control: 'number' },
    matchAnchorWidth: { control: 'boolean' },
    autoFocus: { control: 'boolean' },
    restoreFocus: { control: 'boolean' },
    keepMounted: { control: 'boolean' },
    open: { table: { disable: true } },
    anchorRef: { table: { disable: true } },
    onOpenChange: { table: { disable: true } },
    children: { control: false },
  },
  // The stories hold the real `open` and `anchorRef`; these satisfy the required props.
  args: { open: false, anchorRef: { current: null } },
  parameters: {
    docs: {
      description: {
        component:
          'The positioned shell behind a popup that opens from an element, such as the Popup (it has no Figma counterpart: Figma draws the panel only). It is in the browser\'s top layer, so no ancestor clips it; it is placed against the anchor (below, above or beside it, lined up with its start or end edge or centred on it), flips to the opposite side when there is no room, limits its height to the room that is left, and follows the anchor on scroll and resize. The anchor owns the toggle. The popover closes by itself on Escape, on a press outside and when the focus moves away, by calling `onOpenChange(false, reason)`, and gives the focus back to the anchor (turn `restoreFocus` off for a popover that never takes the focus, such as the Tooltip bubble). It has `role="dialog"`: give it an `aria-label`. It sits spacing/s from the anchor, as in the Figma Dropdown demo, unless you give it an `offset`, fades and slides in from the anchor (ease out, 300ms, the easing of the Figma prototypes) and fades out again in 150ms; with a reduced-motion preference it only appears and disappears.',
      },
    },
  },
} satisfies Meta<typeof Popover>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The props of the Popover and the texts of the demo around it. */
type PopoverDemoArgs = ComponentProps<typeof Popover> & { trigger: string; text: string; button: string };

function Card({ children }: { children?: React.ReactNode }) {
  return (
    <div
      style={{
        boxSizing: 'border-box',
        width: 240,
        padding: 16,
        borderRadius: 12,
        background: 'var(--theme-color-background-primary)',
        boxShadow: 'var(--shadow-shadow-m)',
        color: 'var(--theme-color-font-interactive-idle-secondary)',
        fontFamily: 'var(--font-interactive-label-text-md-sans-regular-family), sans-serif',
        fontSize: 'var(--font-interactive-label-text-md-sans-regular-size)',
        lineHeight: 'var(--font-interactive-label-text-md-sans-regular-line-height)',
      }}
    >
      {children}
    </div>
  );
}

// The docs show this story's own source (`docs.source.type: 'code'`): the JSX Storybook would generate
// drops the hooks, and it reads `element.ref` on the anchor button, which React 19 warns about in dev.
/** Any content: a button toggles it, Escape, a press outside or tabbing away closes it. */
export const Default: StoryObj<PopoverDemoArgs> = {
  args: {
    placement: 'bottom-start',
    matchAnchorWidth: false,
    autoFocus: true,
    keepMounted: false,
    trigger: 'Details',
    text: 'Anything can go in here.',
    button: 'Got it',
  },
  argTypes: {
    trigger: { description: 'The text of the button that opens the popover.' },
    text: { description: 'The text in the popover.' },
    button: { description: 'The text of the button in the popover.' },
  },
  // The snapshot waits for the popover to finish fading in.
  parameters: { layout: 'padded', docs: { source: { type: 'code' } }, chromatic: { delay: 700 } },
  render: function Render({ trigger, text, button, ...args }) {
    const anchor = useRef<HTMLButtonElement>(null);
    const id = useId();
    const [open, setOpen] = useState(false);
    return (
      <div style={{ minHeight: 220 }}>
        <Button ref={anchor} hierarchy="Secondary" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
          {trigger}
        </Button>
        <Popover {...args} id={id} aria-label={trigger} anchorRef={anchor} open={open} onOpenChange={setOpen}>
          <Card>
            <p style={{ margin: '0 0 12px' }}>{text}</p>
            <Button size="L" onClick={() => setOpen(false)}>
              {button}
            </Button>
          </Card>
        </Popover>
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: /details/i }));
  },
};

/** The eight placements: below, above or beside the anchor. Near the edge of the viewport a popover flips to the opposite side. */
export const Placements: Story = {
  parameters: { layout: 'padded', chromatic: { delay: 700 } },
  render: function Render() {
    const placements: PopoverPlacement[] = [
      'bottom-start',
      'bottom-end',
      'top-start',
      'top-end',
      'right-start',
      'right-end',
      'left-start',
      'left-end',
    ];
    const [active, setActive] = useState<PopoverPlacement>('bottom-start');
    const anchor = useRef<HTMLButtonElement>(null);
    const [open, setOpen] = useState(true);
    return (
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 16, justifyItems: 'center', padding: '200px 0' }}>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {placements.map((placement) => (
            <Button
              key={placement}
              hierarchy={placement === active ? 'Primary' : 'Secondary'}
              onClick={() => {
                setActive(placement);
                setOpen(true);
              }}
            >
              {placement}
            </Button>
          ))}
        </div>
        <Button ref={anchor} hierarchy="Tertiary" aria-expanded={open} onClick={() => setOpen(!open)}>
          Anchor
        </Button>
        <Popover aria-label="Placement" anchorRef={anchor} open={open} onOpenChange={setOpen} placement={active} autoFocus={false}>
          <Card>{active}</Card>
        </Popover>
      </div>
    );
  },
};
