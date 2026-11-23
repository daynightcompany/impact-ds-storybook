import type { Decorator, Preview, ReactRenderer } from '@storybook/react-vite';
import { withThemeByDataAttribute } from '@storybook/addon-themes';
import { useEffect } from 'storybook/preview-api';
import { applyBreakpoint } from '../src/styles/breakpoint';
import '../src/styles/tokens.css';
// Hand-maintained companion to tokens.css: font import + alpha-color stopgap.
import '../src/styles/tokens.extras.css';
// Stopgap until the "Variables to Tokens" plugin exports text styles per mode:
// Mobile values for the Interactive-Label and paragraph text styles.
import '../src/styles/tokens.text-modes.css';
// Storybook-only styles (Docs background follows the theme).
import './preview.css';

/**
 * Breakpoint axis (Desktop is the default, Mobile is the 375 mode), driven by
 * the toolbar. The attribute names live in src/styles/breakpoint.ts, shared
 * with the useBreakpointTokens hook that apps use.
 *
 * Same approach as the theme switcher (see WORKFLOW.md): set the attributes
 * directly on <html> instead of wrapping the story in a <div>, so it also
 * works in Docs. addon-themes only supports one switcher, hence the custom
 * decorator for the second axis. Storybook follows the toolbar, not the
 * preview width, so the Viewport tool alone doesn't switch modes.
 */
const withBreakpoint: Decorator = (Story, context) => {
  const breakpoint = context.globals.breakpoint === 'mobile' ? 'mobile' : 'desktop';

  useEffect(() => {
    applyBreakpoint(breakpoint);
  }, [breakpoint]);

  return Story();
};

type ArgTypesEnhancer = NonNullable<Preview['argTypesEnhancers']>[number];
type ArgsEnhancer = NonNullable<Preview['argsEnhancers']>[number];
type ArgType = ReturnType<ArgTypesEnhancer>[string];

const hasArg = (args: object | undefined, name: string) => !!args && Object.prototype.hasOwnProperty.call(args, name);

/**
 * The control an arg has: its type (`text`, `boolean`, `object`, ...) and
 * whether it is switched off. Storybook has turned a shorthand such as
 * `control: 'text'` into an object by now, but the types still allow both.
 */
function controlOf(argType: ArgType | undefined): { type?: string; disable: boolean } {
  const control = argType?.control;
  if (typeof control === 'string') return { type: control, disable: false };
  if (!control) return { disable: false };
  return {
    type: 'type' in control ? control.type : undefined,
    disable: 'disable' in control && !!control.disable,
  };
}

/**
 * The text a label prop shows when nothing is passed: the string default of a
 * prop typed string or ReactNode (children, titles), read from the component.
 */
function defaultText(argType: ArgType | undefined): string | undefined {
  const type = argType?.type;
  const holdsText = typeof type === 'object' && (type.name === 'string' || (type.name === 'other' && type.value === 'ReactNode'));
  const summary = argType?.table?.defaultValue?.summary;
  const match = holdsText && typeof summary === 'string' ? /^(['"])(.+)\1$/s.exec(summary) : null;
  return match ? match[2].replace(/\\(['"\\])/g, '$1') : undefined;
}

/**
 * What the `children` of a component is, in words. The Controls and the Docs
 * table show this name; the prop in the code stays `children`. Anything not
 * listed is a `label` (Button, Chip, Tab, Checkbox, Radiobutton, Label, ...).
 */
const CHILDREN_NAMES: Record<string, string> = {
  'Impact DS/Article card': 'title',
  'Impact DS/Avatar': 'initials',
  'Impact DS/Banner': 'text',
  'Impact DS/Banner text': 'text',
  'Impact DS/Card with icons': 'title',
  'Impact DS/Cell list': 'title',
  'Impact DS/Cell selector': 'title',
  'Impact DS/Cookie banner': 'text',
  'Impact DS/Drag skeleton': 'text',
  'Impact DS/Image carousel text': 'title',
  'Impact DS/Notification': 'text',
  'Impact DS/Popup text': 'text',
  'Impact DS/Profile photo': 'initials',
  'Impact DS/Quote': 'quote',
  'Impact DS/Simple text block': 'title',
  'Impact DS/Slide preview card': 'title',
  'Impact DS/Text style': 'text',
  'Impact DS/Tooltip': 'text',
};

/**
 * The name to show for `children`. When the component already has another prop
 * with that name (the `label` switch of a Checkbox), it is `labelText`, like
 * `helperText`; `children` itself when that is taken too.
 */
function childrenName(title: string | undefined, argTypes: object): string {
  const shown = (title && CHILDREN_NAMES[title]) || 'label';
  if (!hasArg(argTypes, shown)) return shown;
  return hasArg(argTypes, `${shown}Text`) ? 'children' : `${shown}Text`;
}

/**
 * Text fields for labels. Storybook shows a prop typed ReactNode (children,
 * titles) as a JSON box and a prop typed boolean | ReactNode (helper text,
 * error, buttons of a footer) as a switch, so a label could not be typed in.
 * Wherever a story passes a string, or the component has a string default,
 * that arg gets a plain text field; selects, radios, colours and dates keep
 * their own controls. A text `children` is shown as `label`, `title`, ...
 *
 * Second pass, so it runs after Storybook has inferred the controls.
 */
const textFieldForStrings: ArgTypesEnhancer = ({ argTypes, initialArgs, title }) => {
  const result = { ...argTypes };
  for (const name of new Set([...Object.keys(argTypes), ...Object.keys(initialArgs ?? {})])) {
    const argType = result[name];
    const isText =
      typeof initialArgs?.[name] === 'string' || (!hasArg(initialArgs, name) && defaultText(argType) !== undefined);
    if (!isText) continue;
    const { type, disable } = controlOf(argType);
    if (disable || (type !== undefined && type !== 'object' && type !== 'boolean')) continue;
    result[name] = { ...argType, name, control: { type: 'text' } };
  }
  // A text `children`, however it became one, is shown as what it is. A name a story has given it stays.
  const children = result.children;
  if (children && (!children.name || children.name === 'children')) {
    const { type, disable } = controlOf(children);
    if (!disable && type === 'text') result.children = { ...children, name: childrenName(title, result) };
  }
  return result;
};
textFieldForStrings.secondPass = true;

/**
 * Fills those text fields with the text that is on the screen, so the Controls
 * show what a label says now and it can be edited in place. The value is the
 * component's own default, so nothing changes in the story.
 */
const showDefaultTexts: ArgsEnhancer = ({ argTypes, initialArgs }) => {
  const added: Record<string, string> = {};
  for (const [name, argType] of Object.entries(argTypes)) {
    if (hasArg(initialArgs, name) || argType.table?.disable) continue;
    const { type, disable } = controlOf(argType);
    if (disable || type !== 'text') continue;
    const text = defaultText(argType);
    if (text !== undefined) added[name] = text;
  }
  return added;
};

const preview: Preview = {
  argTypesEnhancers: [textFieldForStrings],
  argsEnhancers: [showDefaultTexts],

  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },

    backgrounds: {
      disable: true,
    },

    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: 'todo'
    }
  },

  globalTypes: {
    breakpoint: {
      description: 'Breakpoint mode of the tokens (Desktop is the default)',
      toolbar: {
        title: 'Breakpoint',
        icon: 'browser',
        dynamicTitle: true,
        items: [
          { value: 'desktop', title: 'Desktop (1920)', icon: 'browser' },
          { value: 'mobile', title: 'Mobile (375)', icon: 'mobile' },
        ],
      },
    },
  },

  initialGlobals: {
    breakpoint: 'desktop',
  },

  decorators: [
    withThemeByDataAttribute<ReactRenderer>({
      themes: {
        Day: 'light',
        Night: 'impact-night-mode',
        SMAL: 'smal',
      },
      defaultTheme: 'Day',
      attributeName: 'data-theme',
      parentSelector: 'html',
    }),
    withBreakpoint,
  ],
};

export default preview;
