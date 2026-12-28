import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0708 } from '../barrel-components';

export interface LargeEnabledCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function LargeEnabledCheckbox({ label = 'LargeEnabledCheckbox', defaultChecked = false, onChange }: LargeEnabledCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0708 />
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
