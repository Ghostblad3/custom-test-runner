import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0310 } from '../barrel-components';

export interface StackedPinnedCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function StackedPinnedCheckbox({ label = 'StackedPinnedCheckbox', defaultChecked = false, onChange }: StackedPinnedCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0310 />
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
