import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0817 } from '../barrel-components';

export interface GhostEnabledCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function GhostEnabledCheckbox({ label = 'GhostEnabledCheckbox', defaultChecked = false, onChange }: GhostEnabledCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0817 />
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
