import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0126 } from '../barrel-components';

export interface LargeSelectAllCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function LargeSelectAllCheckbox({ label = 'LargeSelectAllCheckbox', defaultChecked = false, onChange }: LargeSelectAllCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0126 />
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
