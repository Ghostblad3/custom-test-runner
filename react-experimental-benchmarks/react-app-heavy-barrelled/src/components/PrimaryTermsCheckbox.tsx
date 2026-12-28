import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0863 } from '../barrel-components';

export interface PrimaryTermsCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function PrimaryTermsCheckbox({ label = 'PrimaryTermsCheckbox', defaultChecked = false, onChange }: PrimaryTermsCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0863 />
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
