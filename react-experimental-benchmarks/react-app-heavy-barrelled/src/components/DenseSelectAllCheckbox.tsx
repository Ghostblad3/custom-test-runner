import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0995 } from '../barrel-components';

export interface DenseSelectAllCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function DenseSelectAllCheckbox({ label = 'DenseSelectAllCheckbox', defaultChecked = false, onChange }: DenseSelectAllCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0995 />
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
