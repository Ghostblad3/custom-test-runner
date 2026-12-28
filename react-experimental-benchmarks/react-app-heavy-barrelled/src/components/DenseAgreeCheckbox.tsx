import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0114 } from '../barrel-components';

export interface DenseAgreeCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function DenseAgreeCheckbox({ label = 'DenseAgreeCheckbox', defaultChecked = false, onChange }: DenseAgreeCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0114 />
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
