import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0764 } from '../barrel-components';

export interface StackedTermsCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function StackedTermsCheckbox({ label = 'StackedTermsCheckbox', defaultChecked = false, onChange }: StackedTermsCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0764 />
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
