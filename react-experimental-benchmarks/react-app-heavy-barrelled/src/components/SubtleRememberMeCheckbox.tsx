import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0522 } from '../barrel-components';

export interface SubtleRememberMeCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function SubtleRememberMeCheckbox({ label = 'SubtleRememberMeCheckbox', defaultChecked = false, onChange }: SubtleRememberMeCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0522 />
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
