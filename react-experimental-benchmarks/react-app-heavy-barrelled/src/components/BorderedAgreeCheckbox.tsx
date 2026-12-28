import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0148 } from '../barrel-components';

export interface BorderedAgreeCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function BorderedAgreeCheckbox({ label = 'BorderedAgreeCheckbox', defaultChecked = false, onChange }: BorderedAgreeCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0148 />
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
