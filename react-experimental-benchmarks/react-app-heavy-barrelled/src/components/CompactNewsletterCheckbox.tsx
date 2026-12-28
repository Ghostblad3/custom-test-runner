import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0537 } from '../barrel-components';

export interface CompactNewsletterCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function CompactNewsletterCheckbox({ label = 'CompactNewsletterCheckbox', defaultChecked = false, onChange }: CompactNewsletterCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0537 />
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
