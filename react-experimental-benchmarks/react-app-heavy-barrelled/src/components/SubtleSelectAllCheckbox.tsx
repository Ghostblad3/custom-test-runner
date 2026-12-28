import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0074 } from '../barrel-components';

export interface SubtleSelectAllCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function SubtleSelectAllCheckbox({ label = 'SubtleSelectAllCheckbox', defaultChecked = false, onChange }: SubtleSelectAllCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0074 />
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
