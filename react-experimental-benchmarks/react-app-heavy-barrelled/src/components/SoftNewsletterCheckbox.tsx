import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0517 } from '../barrel-components';

export interface SoftNewsletterCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function SoftNewsletterCheckbox({ label = 'SoftNewsletterCheckbox', defaultChecked = false, onChange }: SoftNewsletterCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0517 />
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
