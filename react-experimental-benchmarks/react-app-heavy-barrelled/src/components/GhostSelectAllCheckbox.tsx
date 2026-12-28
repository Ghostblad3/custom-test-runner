import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0687 } from '../barrel-components';

export interface GhostSelectAllCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function GhostSelectAllCheckbox({ label = 'GhostSelectAllCheckbox', defaultChecked = false, onChange }: GhostSelectAllCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0687 />
      {(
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
  )}
    </>
  );
}
