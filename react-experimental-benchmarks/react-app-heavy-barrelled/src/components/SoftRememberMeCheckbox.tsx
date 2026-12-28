import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0221 } from '../barrel-components';

export interface SoftRememberMeCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function SoftRememberMeCheckbox({ label = 'SoftRememberMeCheckbox', defaultChecked = false, onChange }: SoftRememberMeCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0221 />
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
