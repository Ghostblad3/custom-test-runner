import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0671 } from '../barrel-components';

export interface StackedFavoriteCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function StackedFavoriteCheckbox({ label = 'StackedFavoriteCheckbox', defaultChecked = false, onChange }: StackedFavoriteCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0671 />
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
