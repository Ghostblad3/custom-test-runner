import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0234 } from '../barrel-components';

export interface GhostFlaggedCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function GhostFlaggedCheckbox({ label = 'GhostFlaggedCheckbox', defaultChecked = false, onChange }: GhostFlaggedCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0234 />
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
