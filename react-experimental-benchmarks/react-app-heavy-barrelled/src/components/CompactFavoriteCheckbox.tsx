import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0330 } from '../barrel-components';

export interface CompactFavoriteCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function CompactFavoriteCheckbox({ label = 'CompactFavoriteCheckbox', defaultChecked = false, onChange }: CompactFavoriteCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0330 />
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
