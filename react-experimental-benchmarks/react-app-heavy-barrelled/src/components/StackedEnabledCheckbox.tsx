import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0394 } from '../barrel-components';

export interface StackedEnabledCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function StackedEnabledCheckbox({ label = 'StackedEnabledCheckbox', defaultChecked = false, onChange }: StackedEnabledCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0394 />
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
