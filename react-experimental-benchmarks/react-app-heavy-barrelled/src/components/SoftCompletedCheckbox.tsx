import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0549 } from '../barrel-components';

export interface SoftCompletedCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function SoftCompletedCheckbox({ label = 'SoftCompletedCheckbox', defaultChecked = false, onChange }: SoftCompletedCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0549 />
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
