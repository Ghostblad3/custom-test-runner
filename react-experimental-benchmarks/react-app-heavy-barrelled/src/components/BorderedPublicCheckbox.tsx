import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0982 } from '../barrel-components';

export interface BorderedPublicCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function BorderedPublicCheckbox({ label = 'BorderedPublicCheckbox', defaultChecked = false, onChange }: BorderedPublicCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0982 />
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
