import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0635 } from '../barrel-components';

export interface SoftAgreeCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function SoftAgreeCheckbox({ label = 'SoftAgreeCheckbox', defaultChecked = false, onChange }: SoftAgreeCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0635 />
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
