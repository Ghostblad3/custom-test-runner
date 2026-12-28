import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0474 } from '../barrel-components';

export interface FloatingFavoriteCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function FloatingFavoriteCheckbox({ label = 'FloatingFavoriteCheckbox', defaultChecked = false, onChange }: FloatingFavoriteCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0474 />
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
