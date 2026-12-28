import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0456 } from '../barrel-components';

export interface LargeRememberMeCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function LargeRememberMeCheckbox({ label = 'LargeRememberMeCheckbox', defaultChecked = false, onChange }: LargeRememberMeCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0456 />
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
