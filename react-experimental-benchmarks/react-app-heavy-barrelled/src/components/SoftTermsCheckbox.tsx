import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0561 } from '../barrel-components';

export interface SoftTermsCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function SoftTermsCheckbox({ label = 'SoftTermsCheckbox', defaultChecked = false, onChange }: SoftTermsCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0561 />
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
