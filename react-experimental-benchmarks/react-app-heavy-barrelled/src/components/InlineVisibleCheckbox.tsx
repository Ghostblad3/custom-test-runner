import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0040 } from '../barrel-components';

export interface InlineVisibleCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function InlineVisibleCheckbox({ label = 'InlineVisibleCheckbox', defaultChecked = false, onChange }: InlineVisibleCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0040 />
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
