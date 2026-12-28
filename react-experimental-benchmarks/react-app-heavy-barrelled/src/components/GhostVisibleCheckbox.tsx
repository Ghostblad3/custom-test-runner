import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0172 } from '../barrel-components';

export interface GhostVisibleCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function GhostVisibleCheckbox({ label = 'GhostVisibleCheckbox', defaultChecked = false, onChange }: GhostVisibleCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0172 />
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
