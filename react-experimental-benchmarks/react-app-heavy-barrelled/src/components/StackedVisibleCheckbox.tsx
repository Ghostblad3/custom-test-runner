import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0575 } from '../barrel-components';

export interface StackedVisibleCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function StackedVisibleCheckbox({ label = 'StackedVisibleCheckbox', defaultChecked = false, onChange }: StackedVisibleCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0575 />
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
