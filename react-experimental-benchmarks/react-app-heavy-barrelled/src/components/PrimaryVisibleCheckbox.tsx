import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0911 } from '../barrel-components';

export interface PrimaryVisibleCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function PrimaryVisibleCheckbox({ label = 'PrimaryVisibleCheckbox', defaultChecked = false, onChange }: PrimaryVisibleCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0911 />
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
