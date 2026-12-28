import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0865 } from '../barrel-components';

export interface DenseEnabledCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function DenseEnabledCheckbox({ label = 'DenseEnabledCheckbox', defaultChecked = false, onChange }: DenseEnabledCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0865 />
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
