import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0495 } from '../barrel-components';

export interface BorderedTermsCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function BorderedTermsCheckbox({ label = 'BorderedTermsCheckbox', defaultChecked = false, onChange }: BorderedTermsCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0495 />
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
