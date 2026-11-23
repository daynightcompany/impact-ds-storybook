import { type ComponentProps, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ImageCarouselWithText, ImageCarouselWithTextImage } from './ImageCarouselWithText';
import { ImageCarouselText, ImageCarouselTextLayers } from '../ImageCarouselText/ImageCarouselText';
import { labelList } from '../storyLabels';

/** The props of the carousel and the texts of its items: a title for each, a subtitle for all. */
type CarouselArgs = ComponentProps<typeof ImageCarouselWithText> & { labels: string; subtitle: string };

/** Figma shows four items in the carousel. */
const TEXT_ARGS = {
  labels: 'Placeholder Title, Placeholder Title, Placeholder Title, Placeholder Title',
  subtitle: 'Placeholder subtitle',
};

const TEXT_ARG_TYPES = {
  labels: { description: 'The titles of the items, separated by commas.' },
  subtitle: { description: 'The subtitle of the items.' },
};

/** How long an item stays Active in the timer demo, in milliseconds. */
const SHOW_TIME = 3000;

/**
 * The items of the carousel: the one at `slide` (counted from 1) is Active, the others go to their picture when they are pressed.
 * With `duration` the line of the Active item is the timer, and when it is full the next item is Active (after the last one comes the first).
 */
function Items({
  labels,
  subtitle,
  slide,
  onSlide,
  duration,
}: {
  labels: string;
  subtitle: string;
  slide: number;
  onSlide: (slide: number) => void;
  duration?: number;
}) {
  const titles = labelList(labels);
  return (
    <>
      {titles.map((title, index) => {
        const active = slide === index + 1;
        return (
          <ImageCarouselText
            key={index}
            state={active ? 'Active' : 'Inactive'}
            duration={duration}
            subtitle={subtitle}
            onProgressEnd={() => onSlide((slide % titles.length) + 1)}
            onClick={active ? undefined : () => onSlide(index + 1)}
          >
            {title}
          </ImageCarouselText>
        );
      })}
    </>
  );
}

const meta = {
  title: 'Impact DS/Image carousel with text',
  component: ImageCarouselWithText,
  tags: ['autodocs'],
  argTypes: {
    children: { control: false },
  },
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Converted from the Figma "Image carousel with text/Left/Top" component (node 9587:7983) in the SMAL Impact Design System file. Source of truth for variants: Figma. A frame as big as the viewport, 1920 x 1080 on Desktop and 375 x 812 on Mobile (the Figma viewport/width and viewport/height variables; use the Breakpoint switch in the toolbar), but not higher than the window (100vh), with one slot in the middle of it. Figma fills the slot with a column of four `ImageCarouselText` items, the first one Active, and a picture beside it (an `ImageCarouselWithTextImage`); the slot is a row that wraps, so on Mobile the picture goes below the items. The picture fills the width that is left beside the items and is 80% of the window high at the most (876 at the most, as in Figma); on Mobile it is 294 high. Pass `children` to fill the slot with your own content; the Manual demo and Timer demo stories switch between the items. In the Timer demo the line of the Active item is the timer (give the `ImageCarouselText` items a `duration`), which Figma does not have yet. The frame is as wide as the viewport variable, or as wide as the space it is in when that is narrower.',
      },
    },
  },
} satisfies Meta<typeof ImageCarouselWithText>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Figma default: four text items, the first Active, and the picture beside them. Desktop and Mobile are both snapshotted. */
export const Default: StoryObj<CarouselArgs> = {
  args: TEXT_ARGS,
  argTypes: TEXT_ARG_TYPES,
  render: ({ labels, subtitle, ...args }) => (
    <ImageCarouselWithText {...args}>
      <ImageCarouselTextLayers>
        {labelList(labels).map((title, index) => (
          <ImageCarouselText key={index} state={index === 0 ? 'Active' : 'Inactive'} subtitle={subtitle}>
            {title}
          </ImageCarouselText>
        ))}
      </ImageCarouselTextLayers>
      <ImageCarouselWithTextImage />
    </ImageCarouselWithText>
  ),
  parameters: {
    chromatic: {
      modes: {
        desktop: { breakpoint: 'desktop' },
        mobile: { breakpoint: 'mobile' },
      },
    },
  },
};

/** Your own content in the slot: here the third item is Active. */
export const OwnContent: Story = {
  name: 'Own content',
  args: {
    children: (
      <>
        <ImageCarouselTextLayers>
          <ImageCarouselText state="Inactive" />
          <ImageCarouselText state="Inactive" />
          <ImageCarouselText state="Active" />
          <ImageCarouselText state="Inactive" />
        </ImageCarouselTextLayers>
        <ImageCarouselWithTextImage />
      </>
    ),
  },
};

/** Press an Inactive item to go to its picture: it becomes the Active one, and the one that was Active goes back to Inactive. The change eases. */
export const ManualDemo: StoryObj<CarouselArgs> = {
  name: 'Manual demo',
  args: TEXT_ARGS,
  argTypes: TEXT_ARG_TYPES,
  parameters: { chromatic: { disableSnapshot: true }, docs: { source: { type: 'code' } } },
  render: function Render({ labels, subtitle }) {
    const [slide, setSlide] = useState(1);
    return (
      <ImageCarouselWithText>
        <ImageCarouselTextLayers>
          <Items labels={labels} subtitle={subtitle} slide={slide} onSlide={setSlide} />
        </ImageCarouselTextLayers>
        <ImageCarouselWithTextImage />
      </ImageCarouselWithText>
    );
  },
};

/** The line of the Active item is the timer: it fills from the top over three seconds, and then the next item is Active (after the last one comes the first). Pressing an item goes to it, and its line starts to fill; the line that was running stays where it stopped and fades out. Figma has the line whole, so this is not in Figma yet. */
export const TimerDemo: StoryObj<CarouselArgs> = {
  name: 'Timer demo',
  args: TEXT_ARGS,
  argTypes: TEXT_ARG_TYPES,
  parameters: { chromatic: { disableSnapshot: true }, docs: { source: { type: 'code' } } },
  render: function Render({ labels, subtitle }) {
    const [slide, setSlide] = useState(1);
    return (
      <ImageCarouselWithText>
        <ImageCarouselTextLayers>
          <Items labels={labels} subtitle={subtitle} slide={slide} onSlide={setSlide} duration={SHOW_TIME} />
        </ImageCarouselTextLayers>
        <ImageCarouselWithTextImage />
      </ImageCarouselWithText>
    );
  },
};
