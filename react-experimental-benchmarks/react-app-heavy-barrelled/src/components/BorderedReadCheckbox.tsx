import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0033 } from '../barrel-components';

export interface BorderedReadCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function BorderedReadCheckbox({ label = 'BorderedReadCheckbox', defaultChecked = false, onChange }: BorderedReadCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0033 />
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
