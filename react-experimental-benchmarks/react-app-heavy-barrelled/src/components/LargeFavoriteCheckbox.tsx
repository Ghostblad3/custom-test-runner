import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0201 } from '../barrel-components';

export interface LargeFavoriteCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function LargeFavoriteCheckbox({ label = 'LargeFavoriteCheckbox', defaultChecked = false, onChange }: LargeFavoriteCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0201 />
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
