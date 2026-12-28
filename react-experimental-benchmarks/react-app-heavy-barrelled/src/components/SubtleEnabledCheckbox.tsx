import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0168 } from '../barrel-components';

export interface SubtleEnabledCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function SubtleEnabledCheckbox({ label = 'SubtleEnabledCheckbox', defaultChecked = false, onChange }: SubtleEnabledCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0168 />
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
