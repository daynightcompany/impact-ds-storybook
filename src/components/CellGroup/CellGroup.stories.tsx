import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { CellGroup } from './CellGroup';
import { CellList } from '../CellList/CellList';
import { CellSelector } from '../CellSelector/CellSelector';
import { Avatar } from '../Avatar/Avatar';
import { Icon } from '../Icon';
import { labelList, type WithLabels } from '../storyLabels';

type CellGroupArgs = WithLabels<typeof CellGroup>;

/** What each row of the Link group has besides its title. */
const LINK_ROWS = [
  { icon: <Icon name="account" /> },
  { icon: <Icon name="alert" />, subtitle: 'Choose what we email you' },
  { icon: <Icon name="files" />, label: '2.4 GB' },
  { avatar: <Avatar type="Initials">DN</Avatar>, subtitle: 'Design Systems Lead' },
];

type SelectorRow = { value?: string; defaultChecked?: boolean; subtitle?: string };

/** One selector for each of the comma-separated `labels`; in a Radio group a row without a value gets one. */
const selectors = (labels: string, rows: SelectorRow[] = [], radio = false) =>
  labelList(labels).map((title, index) => (
    <CellSelector key={`${index}-${title}`} {...(radio ? { value: `option-${index + 1}` } : {})} {...rows[index]}>
      {title}
    </CellSelector>
  ));

const meta = {
  title: 'Impact DS/Cell group',
  component: CellGroup,
  tags: ['autodocs'],
  argTypes: {
    type: { control: 'select', options: ['Link', 'Radio', 'Switch', 'Checkbox'] },
    labels: { description: 'The titles of the cells, separated by commas.' },
  },
  args: { onValueChange: fn() },
  decorators: [
    (Story) => (
      <div style={{ width: 420, maxWidth: '100%' }}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component:
          'Converted from the Figma "Cell group" component set (node 9587:5878) in the SMAL Impact Design System file. Type is Link (cell list rows), Radio, Switch or Checkbox (cell selector rows); the Items slot is the children. A Divider is added between the rows for you, with spacing/2xs above and below it. A Link group is a list. A Radio group is a radio group: give each `CellSelector` a `value` and the group a `value` / `defaultValue` and `onValueChange`; Tab enters it once and the arrow keys move and select. Use the Breakpoint switch in the toolbar to see the Mobile values.',
      },
    },
  },
} satisfies Meta<CellGroupArgs>;

export default meta;
type Story = StoryObj<CellGroupArgs>;

export const Link: Story = {
  args: { type: 'Link', 'aria-label': 'Settings', labels: 'Account, Notifications, Storage, Profile' },
  render: ({ labels, ...args }) => (
    <CellGroup {...args}>
      {labelList(labels).map((title, index) => (
        <CellList key={`${index}-${title}`} {...LINK_ROWS[index]}>
          {title}
        </CellList>
      ))}
    </CellGroup>
  ),
};

export const Radio: Story = {
  args: { type: 'Radio', defaultValue: 'weekly', 'aria-label': 'Digest frequency', labels: 'Daily, Weekly, Never' },
  render: ({ labels, ...args }) => (
    <CellGroup key={labels} {...args}>
      {selectors(labels, [{ value: 'daily' }, { value: 'weekly', subtitle: 'Every Monday' }, { value: 'never' }], true)}
    </CellGroup>
  ),
};

export const Switch: Story = {
  args: { type: 'Switch', 'aria-label': 'Notification channels', labels: 'Email, Push, SMS' },
  render: ({ labels, ...args }) => (
    <CellGroup {...args}>
      {selectors(labels, [{ defaultChecked: true }, { subtitle: 'Only for important updates' }])}
    </CellGroup>
  ),
};

export const Checkbox: Story = {
  args: { type: 'Checkbox', 'aria-label': 'Topics', labels: 'Design, Engineering, Product' },
  render: ({ labels, ...args }) => (
    <CellGroup {...args}>
      {selectors(labels, [{ defaultChecked: true }, {}, { defaultChecked: true, subtitle: 'Roadmap and releases' }])}
    </CellGroup>
  ),
};

function ControlledRadioDemo() {
  const [value, setValue] = useState('b');
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 16 }}>
      <CellGroup type="Radio" value={value} onValueChange={setValue} aria-label="Plan">
        <CellSelector value="a">Starter</CellSelector>
        <CellSelector value="b">Team</CellSelector>
        <CellSelector value="c">Enterprise</CellSelector>
      </CellGroup>
      <span style={{ fontSize: 14 }}>Selected: {value}</span>
    </div>
  );
}

export const ControlledRadio: Story = {
  argTypes: { labels: { table: { disable: true } } },
  render: () => <ControlledRadioDemo />,
};

export const AllTypes: Story = {
  args: { labels: 'Title, Title, Title' },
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
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 32, width: 420, maxWidth: '100%' }}>
      <CellGroup type="Link" aria-label="Link group">
        {labelList(labels).map((title, index) => (
          <CellList key={`${index}-${title}`}>{title}</CellList>
        ))}
      </CellGroup>
      <CellGroup type="Radio" defaultValue="a" aria-label="Radio group">
        {selectors(labels, [{ value: 'a' }, { value: 'b' }, { value: 'c' }], true)}
      </CellGroup>
      <CellGroup type="Switch" aria-label="Switch group">
        {selectors(labels, [{}, { defaultChecked: true }])}
      </CellGroup>
      <CellGroup type="Checkbox" aria-label="Checkbox group">
        {selectors(labels, [{ defaultChecked: true }])}
      </CellGroup>
    </div>
  ),
};
