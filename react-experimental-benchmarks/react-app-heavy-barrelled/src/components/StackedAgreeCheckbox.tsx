import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0118 } from '../barrel-components';

export interface StackedAgreeCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function StackedAgreeCheckbox({ label = 'StackedAgreeCheckbox', defaultChecked = false, onChange }: StackedAgreeCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0118 />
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
