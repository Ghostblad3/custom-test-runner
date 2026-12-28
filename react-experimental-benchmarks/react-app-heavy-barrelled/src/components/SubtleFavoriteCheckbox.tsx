import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0964 } from '../barrel-components';

export interface SubtleFavoriteCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function SubtleFavoriteCheckbox({ label = 'SubtleFavoriteCheckbox', defaultChecked = false, onChange }: SubtleFavoriteCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0964 />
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
