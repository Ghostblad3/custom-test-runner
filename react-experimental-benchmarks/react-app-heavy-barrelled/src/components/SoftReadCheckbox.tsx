import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0299 } from '../barrel-components';

export interface SoftReadCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function SoftReadCheckbox({ label = 'SoftReadCheckbox', defaultChecked = false, onChange }: SoftReadCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0299 />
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
