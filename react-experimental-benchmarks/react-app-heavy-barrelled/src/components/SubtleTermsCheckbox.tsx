import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0011 } from '../barrel-components';

export interface SubtleTermsCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function SubtleTermsCheckbox({ label = 'SubtleTermsCheckbox', defaultChecked = false, onChange }: SubtleTermsCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0011 />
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
