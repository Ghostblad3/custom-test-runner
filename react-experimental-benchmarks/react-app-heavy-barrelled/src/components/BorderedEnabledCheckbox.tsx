import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0668 } from '../barrel-components';

export interface BorderedEnabledCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function BorderedEnabledCheckbox({ label = 'BorderedEnabledCheckbox', defaultChecked = false, onChange }: BorderedEnabledCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0668 />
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
