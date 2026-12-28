import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0701 } from '../barrel-components';

export interface FloatingRememberMeCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function FloatingRememberMeCheckbox({ label = 'FloatingRememberMeCheckbox', defaultChecked = false, onChange }: FloatingRememberMeCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0701 />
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
