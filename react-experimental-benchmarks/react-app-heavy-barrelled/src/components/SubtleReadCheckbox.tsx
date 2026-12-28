import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0723 } from '../barrel-components';

export interface SubtleReadCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function SubtleReadCheckbox({ label = 'SubtleReadCheckbox', defaultChecked = false, onChange }: SubtleReadCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0723 />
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
