import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';

export interface InlineNewsletterCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function InlineNewsletterCheckbox({ label = 'InlineNewsletterCheckbox', defaultChecked = false, onChange }: InlineNewsletterCheckboxProps) {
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
