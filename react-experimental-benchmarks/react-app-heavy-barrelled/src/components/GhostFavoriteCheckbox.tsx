import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0733 } from '../barrel-components';

export interface GhostFavoriteCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function GhostFavoriteCheckbox({ label = 'GhostFavoriteCheckbox', defaultChecked = false, onChange }: GhostFavoriteCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0733 />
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
