import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';

export interface LargeTermsCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function LargeTermsCheckbox({ label = 'LargeTermsCheckbox', defaultChecked = false, onChange }: LargeTermsCheckboxProps) {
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
