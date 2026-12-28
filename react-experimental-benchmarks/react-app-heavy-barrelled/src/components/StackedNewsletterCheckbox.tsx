import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0957 } from '../barrel-components';

export interface StackedNewsletterCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function StackedNewsletterCheckbox({ label = 'StackedNewsletterCheckbox', defaultChecked = false, onChange }: StackedNewsletterCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0957 />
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
