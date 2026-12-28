import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0267 } from '../barrel-components';

export interface FloatingVisibleCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function FloatingVisibleCheckbox({ label = 'FloatingVisibleCheckbox', defaultChecked = false, onChange }: FloatingVisibleCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0267 />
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
