import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0779 } from '../barrel-components';

export interface StackedCompletedCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function StackedCompletedCheckbox({ label = 'StackedCompletedCheckbox', defaultChecked = false, onChange }: StackedCompletedCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0779 />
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
