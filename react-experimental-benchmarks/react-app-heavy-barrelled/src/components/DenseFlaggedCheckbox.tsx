import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0636 } from '../barrel-components';

export interface DenseFlaggedCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function DenseFlaggedCheckbox({ label = 'DenseFlaggedCheckbox', defaultChecked = false, onChange }: DenseFlaggedCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0636 />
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
