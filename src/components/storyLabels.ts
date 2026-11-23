import type { ComponentProps, ElementType } from 'react';

/**
 * Storybook only. Demo stories that show several items (tabs, chips, options)
 * take their labels from one text control, `labels`, separated by commas, so a
 * label of your own can be typed in. This turns that text into the list.
 */
export function labelList(text: string | undefined): string[] {
  return (text ?? '')
    .split(',')
    .map((label) => label.trim())
    .filter(Boolean);
}

/** The props of a component plus the `labels` text control of a demo story. */
export type WithLabels<T extends ElementType> = ComponentProps<T> & { labels: string };

/** Picks the named props of the args, so the matrix stories pass only the text of the controls on. */
export function pick<T extends object, K extends keyof T>(args: T, keys: readonly K[]): Pick<T, K> {
  const picked = {} as Pick<T, K>;
  for (const key of keys) picked[key] = args[key];
  return picked;
}
