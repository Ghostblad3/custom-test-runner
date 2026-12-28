import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0253 } from '../barrel-components';

export interface DenseCompletedCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function DenseCompletedCheckbox({ label = 'DenseCompletedCheckbox', defaultChecked = false, onChange }: DenseCompletedCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0253 />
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
