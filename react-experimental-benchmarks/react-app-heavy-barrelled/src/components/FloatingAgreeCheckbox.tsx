import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0037 } from '../barrel-components';

export interface FloatingAgreeCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function FloatingAgreeCheckbox({ label = 'FloatingAgreeCheckbox', defaultChecked = false, onChange }: FloatingAgreeCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0037 />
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
