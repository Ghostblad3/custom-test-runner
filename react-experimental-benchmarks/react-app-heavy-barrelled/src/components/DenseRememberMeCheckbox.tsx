import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0748 } from '../barrel-components';

export interface DenseRememberMeCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function DenseRememberMeCheckbox({ label = 'DenseRememberMeCheckbox', defaultChecked = false, onChange }: DenseRememberMeCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0748 />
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
