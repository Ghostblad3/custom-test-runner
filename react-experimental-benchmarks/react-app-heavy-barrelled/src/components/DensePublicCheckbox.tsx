import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0043 } from '../barrel-components';

export interface DensePublicCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function DensePublicCheckbox({ label = 'DensePublicCheckbox', defaultChecked = false, onChange }: DensePublicCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0043 />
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
