import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';

export interface GhostImportantCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function GhostImportantCheckbox({ label = 'GhostImportantCheckbox', defaultChecked = false, onChange }: GhostImportantCheckboxProps) {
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
