import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0328 } from '../barrel-components';

export interface InlineFavoriteCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function InlineFavoriteCheckbox({ label = 'InlineFavoriteCheckbox', defaultChecked = false, onChange }: InlineFavoriteCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0328 />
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
