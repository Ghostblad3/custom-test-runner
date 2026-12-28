import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';

export interface FloatingFlaggedCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function FloatingFlaggedCheckbox({ label = 'FloatingFlaggedCheckbox', defaultChecked = false, onChange }: FloatingFlaggedCheckboxProps) {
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
