import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0814 } from '../barrel-components';

export interface DenseFavoriteCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function DenseFavoriteCheckbox({ label = 'DenseFavoriteCheckbox', defaultChecked = false, onChange }: DenseFavoriteCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0814 />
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
