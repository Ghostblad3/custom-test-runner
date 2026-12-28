import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';

export interface DenseReadCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function DenseReadCheckbox({ label = 'DenseReadCheckbox', defaultChecked = false, onChange }: DenseReadCheckboxProps) {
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
