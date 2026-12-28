import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';

export interface PrimaryPinnedCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function PrimaryPinnedCheckbox({ label = 'PrimaryPinnedCheckbox', defaultChecked = false, onChange }: PrimaryPinnedCheckboxProps) {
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
