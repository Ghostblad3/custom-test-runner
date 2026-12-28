import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0654 } from '../barrel-components';

export interface BorderedFavoriteCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function BorderedFavoriteCheckbox({ label = 'BorderedFavoriteCheckbox', defaultChecked = false, onChange }: BorderedFavoriteCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0654 />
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
