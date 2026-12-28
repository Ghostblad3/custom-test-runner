import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';

export interface GhostAgreeCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function GhostAgreeCheckbox({ label = 'GhostAgreeCheckbox', defaultChecked = false, onChange }: GhostAgreeCheckboxProps) {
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
