import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0833 } from '../barrel-components';

export interface SubtleAgreeCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function SubtleAgreeCheckbox({ label = 'SubtleAgreeCheckbox', defaultChecked = false, onChange }: SubtleAgreeCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0833 />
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
