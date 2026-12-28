import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';

export interface StackedTermsCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function StackedTermsCheckbox({ label = 'StackedTermsCheckbox', defaultChecked = false, onChange }: StackedTermsCheckboxProps) {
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
