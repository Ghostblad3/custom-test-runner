import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0451 } from '../barrel-components';

export interface BorderedRememberMeCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function BorderedRememberMeCheckbox({ label = 'BorderedRememberMeCheckbox', defaultChecked = false, onChange }: BorderedRememberMeCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0451 />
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
