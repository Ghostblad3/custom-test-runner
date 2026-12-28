import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';

export interface CompactImportantCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function CompactImportantCheckbox({ label = 'CompactImportantCheckbox', defaultChecked = false, onChange }: CompactImportantCheckboxProps) {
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
