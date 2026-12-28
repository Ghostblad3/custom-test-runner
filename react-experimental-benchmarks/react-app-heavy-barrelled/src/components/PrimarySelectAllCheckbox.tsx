import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0837 } from '../barrel-components';

export interface PrimarySelectAllCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function PrimarySelectAllCheckbox({ label = 'PrimarySelectAllCheckbox', defaultChecked = false, onChange }: PrimarySelectAllCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0837 />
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
