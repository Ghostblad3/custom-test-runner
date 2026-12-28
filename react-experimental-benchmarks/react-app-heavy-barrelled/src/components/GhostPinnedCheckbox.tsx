import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0097 } from '../barrel-components';

export interface GhostPinnedCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function GhostPinnedCheckbox({ label = 'GhostPinnedCheckbox', defaultChecked = false, onChange }: GhostPinnedCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0097 />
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
