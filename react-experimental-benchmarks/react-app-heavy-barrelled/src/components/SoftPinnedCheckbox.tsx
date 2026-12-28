import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0064 } from '../barrel-components';

export interface SoftPinnedCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function SoftPinnedCheckbox({ label = 'SoftPinnedCheckbox', defaultChecked = false, onChange }: SoftPinnedCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0064 />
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
