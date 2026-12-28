import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0082 } from '../barrel-components';

export interface StackedFlaggedCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function StackedFlaggedCheckbox({ label = 'StackedFlaggedCheckbox', defaultChecked = false, onChange }: StackedFlaggedCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0082 />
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
