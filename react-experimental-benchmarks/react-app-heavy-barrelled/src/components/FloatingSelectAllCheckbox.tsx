import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0412 } from '../barrel-components';

export interface FloatingSelectAllCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function FloatingSelectAllCheckbox({ label = 'FloatingSelectAllCheckbox', defaultChecked = false, onChange }: FloatingSelectAllCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0412 />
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
