import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0949 } from '../barrel-components';

export interface FloatingNewsletterCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function FloatingNewsletterCheckbox({ label = 'FloatingNewsletterCheckbox', defaultChecked = false, onChange }: FloatingNewsletterCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0949 />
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
