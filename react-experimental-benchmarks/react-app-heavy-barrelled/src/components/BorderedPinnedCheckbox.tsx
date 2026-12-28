import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0906 } from '../barrel-components';

export interface BorderedPinnedCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function BorderedPinnedCheckbox({ label = 'BorderedPinnedCheckbox', defaultChecked = false, onChange }: BorderedPinnedCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0906 />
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
