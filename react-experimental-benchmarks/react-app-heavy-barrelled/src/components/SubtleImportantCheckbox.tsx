import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0379 } from '../barrel-components';

export interface SubtleImportantCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function SubtleImportantCheckbox({ label = 'SubtleImportantCheckbox', defaultChecked = false, onChange }: SubtleImportantCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0379 />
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
