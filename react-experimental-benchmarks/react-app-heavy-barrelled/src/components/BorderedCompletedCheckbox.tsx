import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0361 } from '../barrel-components';

export interface BorderedCompletedCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function BorderedCompletedCheckbox({ label = 'BorderedCompletedCheckbox', defaultChecked = false, onChange }: BorderedCompletedCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0361 />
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
