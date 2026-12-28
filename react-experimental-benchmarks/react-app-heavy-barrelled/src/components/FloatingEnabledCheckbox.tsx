import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0899 } from '../barrel-components';

export interface FloatingEnabledCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function FloatingEnabledCheckbox({ label = 'FloatingEnabledCheckbox', defaultChecked = false, onChange }: FloatingEnabledCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0899 />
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
