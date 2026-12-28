import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0568 } from '../barrel-components';

export interface DenseVisibleCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function DenseVisibleCheckbox({ label = 'DenseVisibleCheckbox', defaultChecked = false, onChange }: DenseVisibleCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0568 />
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
