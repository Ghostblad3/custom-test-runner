import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0576 } from '../barrel-components';

export interface SoftSelectAllCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function SoftSelectAllCheckbox({ label = 'SoftSelectAllCheckbox', defaultChecked = false, onChange }: SoftSelectAllCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0576 />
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
