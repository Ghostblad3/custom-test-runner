import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0943 } from '../barrel-components';

export interface PrimaryFavoriteCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function PrimaryFavoriteCheckbox({ label = 'PrimaryFavoriteCheckbox', defaultChecked = false, onChange }: PrimaryFavoriteCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0943 />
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
