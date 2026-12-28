import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0658 } from '../barrel-components';

export interface DensePinnedCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function DensePinnedCheckbox({ label = 'DensePinnedCheckbox', defaultChecked = false, onChange }: DensePinnedCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0658 />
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
