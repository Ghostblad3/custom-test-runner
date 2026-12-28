import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0989 } from '../barrel-components';

export interface SubtlePublicCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function SubtlePublicCheckbox({ label = 'SubtlePublicCheckbox', defaultChecked = false, onChange }: SubtlePublicCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0989 />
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
