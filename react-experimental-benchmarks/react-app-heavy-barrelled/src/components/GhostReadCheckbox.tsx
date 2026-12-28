import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0868 } from '../barrel-components';

export interface GhostReadCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function GhostReadCheckbox({ label = 'GhostReadCheckbox', defaultChecked = false, onChange }: GhostReadCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0868 />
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
