import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0150 } from '../barrel-components';

export interface FloatingPublicCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function FloatingPublicCheckbox({ label = 'FloatingPublicCheckbox', defaultChecked = false, onChange }: FloatingPublicCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0150 />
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
