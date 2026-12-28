import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0815 } from '../barrel-components';

export interface StackedRememberMeCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function StackedRememberMeCheckbox({ label = 'StackedRememberMeCheckbox', defaultChecked = false, onChange }: StackedRememberMeCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0815 />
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
