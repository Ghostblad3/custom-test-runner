import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0672 } from '../barrel-components';

export interface LargePublicCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function LargePublicCheckbox({ label = 'LargePublicCheckbox', defaultChecked = false, onChange }: LargePublicCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0672 />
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
