import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0272 } from '../barrel-components';

export interface LargeVisibleCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function LargeVisibleCheckbox({ label = 'LargeVisibleCheckbox', defaultChecked = false, onChange }: LargeVisibleCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0272 />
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
