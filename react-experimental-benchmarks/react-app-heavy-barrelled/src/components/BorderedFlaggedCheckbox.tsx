import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0032 } from '../barrel-components';

export interface BorderedFlaggedCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function BorderedFlaggedCheckbox({ label = 'BorderedFlaggedCheckbox', defaultChecked = false, onChange }: BorderedFlaggedCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0032 />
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
