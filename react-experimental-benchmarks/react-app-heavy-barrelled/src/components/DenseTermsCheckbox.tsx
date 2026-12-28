import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0438 } from '../barrel-components';

export interface DenseTermsCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function DenseTermsCheckbox({ label = 'DenseTermsCheckbox', defaultChecked = false, onChange }: DenseTermsCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0438 />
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
