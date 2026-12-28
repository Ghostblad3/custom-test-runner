import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0453 } from '../barrel-components';

export interface InlineAgreeCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function InlineAgreeCheckbox({ label = 'InlineAgreeCheckbox', defaultChecked = false, onChange }: InlineAgreeCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0453 />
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
