import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0201 } from '../barrel-components';

export interface LargeCompletedCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function LargeCompletedCheckbox({ label = 'LargeCompletedCheckbox', defaultChecked = false, onChange }: LargeCompletedCheckboxProps) {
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
