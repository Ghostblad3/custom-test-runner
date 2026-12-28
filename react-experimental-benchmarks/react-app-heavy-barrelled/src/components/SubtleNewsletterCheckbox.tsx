import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0207 } from '../barrel-components';

export interface SubtleNewsletterCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function SubtleNewsletterCheckbox({ label = 'SubtleNewsletterCheckbox', defaultChecked = false, onChange }: SubtleNewsletterCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0207 />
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
