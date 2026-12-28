import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0515 } from '../barrel-components';

export interface GhostImportantCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function GhostImportantCheckbox({ label = 'GhostImportantCheckbox', defaultChecked = false, onChange }: GhostImportantCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0515 />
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
