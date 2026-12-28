import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';

export interface FloatingCompletedCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function FloatingCompletedCheckbox({ label = 'FloatingCompletedCheckbox', defaultChecked = false, onChange }: FloatingCompletedCheckboxProps) {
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
