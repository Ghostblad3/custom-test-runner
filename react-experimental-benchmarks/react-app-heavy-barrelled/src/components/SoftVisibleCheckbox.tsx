import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0683 } from '../barrel-components';

export interface SoftVisibleCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function SoftVisibleCheckbox({ label = 'SoftVisibleCheckbox', defaultChecked = false, onChange }: SoftVisibleCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0683 />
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
