import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';

export interface GhostReadCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function GhostReadCheckbox({ label = 'GhostReadCheckbox', defaultChecked = false, onChange }: GhostReadCheckboxProps) {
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
