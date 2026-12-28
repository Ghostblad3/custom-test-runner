import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0205 } from '../barrel-components';

export interface SoftPublicCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function SoftPublicCheckbox({ label = 'SoftPublicCheckbox', defaultChecked = false, onChange }: SoftPublicCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0205 />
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
