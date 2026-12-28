import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0017 } from '../barrel-components';

export interface DenseNewsletterCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function DenseNewsletterCheckbox({ label = 'DenseNewsletterCheckbox', defaultChecked = false, onChange }: DenseNewsletterCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0017 />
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
