import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0534 } from '../barrel-components';

export interface FloatingFlaggedCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function FloatingFlaggedCheckbox({ label = 'FloatingFlaggedCheckbox', defaultChecked = false, onChange }: FloatingFlaggedCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0534 />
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
