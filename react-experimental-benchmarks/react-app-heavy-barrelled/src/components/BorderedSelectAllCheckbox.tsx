import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0082 } from '../barrel-components';

export interface BorderedSelectAllCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function BorderedSelectAllCheckbox({ label = 'BorderedSelectAllCheckbox', defaultChecked = false, onChange }: BorderedSelectAllCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0082 />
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
