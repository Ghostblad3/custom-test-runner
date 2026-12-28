// Generates the template-based components in src/components and their tests in src/tests.
// Run with: npm run generate. Existing hand-written components are left untouched.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'src');
const componentsDir = join(root, 'components');
const testsDir = join(root, 'tests');

// Hand-written components (not generated). Their tests live in src/tests as well.
const HAND_WRITTEN = new Set([
  'ConfirmDialog', 'Counter', 'Greeting', 'Notice', 'ProgressBar',
  'RatingInput', 'SearchBox', 'TabbedPanel', 'TodoList', 'ToggleSwitch',
]);

// Each base name is combined with every prefix: 6 templates x 15 bases x 11 prefixes = 990 components.
const PREFIXES = ['Primary', 'Compact', 'Large', 'Ghost', 'Soft', 'Inline', 'Stacked', 'Dense', 'Subtle', 'Bordered', 'Floating'];

const templates = {
  text: {
    names: ['Heading', 'Subtitle', 'Caption', 'Eyebrow', 'Quote', 'Hint', 'Footnote', 'Tagline', 'Headline', 'Byline', 'Excerpt', 'Summary', 'Overline', 'Lead', 'Preface'],
    component: (N) => `import { Typography } from '@mui/material';

export interface ${N}Props {
  text?: string;
}

export function ${N}({ text = '${N}' }: ${N}Props) {
  return <Typography>{text}</Typography>;
}
`,
    test: (N) => `describe('${N}', () => {
  it('renders the default text', () => {
    render(<${N} />);
    expect(screen.getByText('${N}')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<${N} text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
`,
  },
  button: {
    names: ['SaveButton', 'CancelButton', 'DeleteButton', 'EditButton', 'ShareButton', 'CopyButton', 'DownloadButton', 'UploadButton', 'RefreshButton', 'SubmitButton', 'ResetButton', 'LoginButton', 'LogoutButton', 'NextButton', 'BackButton'],
    component: (N) => `import { Button } from '@mui/material';

export interface ${N}Props {
  label?: string;
  onAction?: () => void;
}

export function ${N}({ label = '${N}', onAction }: ${N}Props) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
`,
    test: (N) => `describe('${N}', () => {
  it('renders its label', () => {
    render(<${N} label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<${N} onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: '${N}' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
`,
  },
  checkbox: {
    names: ['TermsCheckbox', 'NewsletterCheckbox', 'RememberMeCheckbox', 'SelectAllCheckbox', 'AgreeCheckbox', 'PublicCheckbox', 'ArchivedCheckbox', 'PinnedCheckbox', 'FavoriteCheckbox', 'ReadCheckbox', 'ImportantCheckbox', 'FlaggedCheckbox', 'CompletedCheckbox', 'VisibleCheckbox', 'EnabledCheckbox'],
    component: (N) => `import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';

export interface ${N}Props {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function ${N}({ label = '${N}', defaultChecked = false, onChange }: ${N}Props) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <FormControlLabel
      label={label}
      control={
        <Checkbox
          checked={checked}
          onChange={(e) => {
            setChecked(e.target.checked);
            onChange?.(e.target.checked);
          }}
        />
      }
    />
  );
}
`,
    test: (N) => `describe('${N}', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<${N} onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: '${N}' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<${N} defaultChecked />);
    expect((screen.getByRole('checkbox', { name: '${N}' }) as HTMLInputElement).checked).toBe(true);
  });
});
`,
  },
  stepper: {
    names: ['QuantityStepper', 'PageStepper', 'VolumeStepper', 'ZoomStepper', 'RatingStepper', 'AgeStepper', 'SeatsStepper', 'GuestsStepper', 'RoomsStepper', 'ItemsStepper', 'DaysStepper', 'RetriesStepper', 'FontSizeStepper', 'BrightnessStepper', 'LevelStepper'],
    component: (N) => `import { useState } from 'react';
import { Button, Stack, Typography } from '@mui/material';

export interface ${N}Props {
  initial?: number;
  min?: number;
  max?: number;
}

export function ${N}({ initial = 0, min = 0, max = 10 }: ${N}Props) {
  const [value, setValue] = useState(() => Math.min(max, Math.max(min, initial)));

  return (
    <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
      <Button aria-label="decrease" disabled={value <= min} onClick={() => setValue((v) => Math.max(min, v - 1))}>
        -
      </Button>
      <Typography aria-live="polite">{value}</Typography>
      <Button aria-label="increase" disabled={value >= max} onClick={() => setValue((v) => Math.min(max, v + 1))}>
        +
      </Button>
    </Stack>
  );
}
`,
    test: (N) => `describe('${N}', () => {
  it('steps within bounds and disables at the limits', () => {
    render(<${N} initial={2} min={0} max={3} />);
    fireEvent.click(screen.getByLabelText('increase'));
    expect(screen.getByText('3')).toBeTruthy();
    expect((screen.getByLabelText('increase') as HTMLButtonElement).disabled).toBe(true);

    fireEvent.click(screen.getByLabelText('decrease'));
    expect(screen.getByText('2')).toBeTruthy();
  });

  it('clamps the initial value to max', () => {
    render(<${N} initial={50} min={0} max={3} />);
    expect(screen.getByText('3')).toBeTruthy();
  });
});
`,
  },
  chip: {
    names: ['TagChip', 'CategoryChip', 'FilterChip', 'SkillChip', 'LabelChip', 'ColorChip', 'CityChip', 'UserChip', 'TopicChip', 'GenreChip', 'StatusChip', 'PriorityChip', 'EmailChip', 'KeywordChip', 'RegionChip'],
    component: (N) => `import { Chip } from '@mui/material';

export interface ${N}Props {
  label?: string;
  onDelete?: () => void;
}

export function ${N}({ label = '${N}', onDelete }: ${N}Props) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
`,
    test: (N) => `describe('${N}', () => {
  it('shows its label', () => {
    render(<${N} label="music" />);
    expect(screen.getByText('music')).toBeTruthy();
  });

  it('calls onDelete from the remove control', () => {
    const onDelete = vi.fn();
    render(<${N} label="music" onDelete={onDelete} />);
    fireEvent.click(screen.getByRole('button', { name: 'remove music' }));
    expect(onDelete).toHaveBeenCalledTimes(1);
  });
});
`,
  },
  input: {
    names: ['NameInput', 'EmailInput', 'PhoneInput', 'CityInput', 'PasswordInput', 'UrlInput', 'ZipInput', 'CompanyInput', 'TitleInput', 'AddressInput', 'NoteInput', 'SlugInput', 'ApiKeyInput', 'UsernameInput', 'AliasInput'],
    component: (N) => `import { useState } from 'react';
import { TextField } from '@mui/material';

export interface ${N}Props {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function ${N}({ label = '${N}', onValueChange }: ${N}Props) {
  const [value, setValue] = useState('');

  return (
    <TextField
      label={label}
      value={value}
      onChange={(e) => {
        setValue(e.target.value);
        onValueChange?.(e.target.value);
      }}
    />
  );
}
`,
    test: (N) => `describe('${N}', () => {
  it('updates its value and reports changes', () => {
    const onValueChange = vi.fn();
    render(<${N} onValueChange={onValueChange} />);
    const input = screen.getByLabelText('${N}') as HTMLInputElement;

    fireEvent.change(input, { target: { value: 'abc' } });

    expect(input.value).toBe('abc');
    expect(onValueChange).toHaveBeenLastCalledWith('abc');
  });
});
`,
  },
};

const testHeader = `import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
`;

mkdirSync(componentsDir, { recursive: true });
mkdirSync(testsDir, { recursive: true });

// Remove previously generated files. Hand-written components and their tests are kept.
for (const dir of [componentsDir, testsDir]) {
  for (const file of readdirSync(dir)) {
    const name = file.replace(/\.test\.tsx$|\.tsx$/, '');
    if (file === 'index.ts' || file === 'setup.ts' || HAND_WRITTEN.has(name)) continue;
    if (file.endsWith('.tsx')) rmSync(join(dir, file));
  }
}

let count = 0;
for (const { names, component, test } of Object.values(templates)) {
  for (const N of PREFIXES.flatMap((prefix) => names.map((base) => prefix + base))) {
    writeFileSync(join(componentsDir, `${N}.tsx`), component(N));
    writeFileSync(join(testsDir, `${N}.test.tsx`), `${testHeader}import { ${N} } from '../components/${N}';\n\n${test(N)}`);
    count++;
  }
}

const barrel = readdirSync(componentsDir)
  .filter((f) => f.endsWith('.tsx'))
  .map((f) => f.replace(/\.tsx$/, ''))
  .sort()
  .map((N) => `export * from './${N}';`)
  .join('\n');
writeFileSync(join(componentsDir, 'index.ts'), `${barrel}\n`);

console.log(`Generated ${count} components and tests; barrel exports ${barrel.split('\n').length}.`);
