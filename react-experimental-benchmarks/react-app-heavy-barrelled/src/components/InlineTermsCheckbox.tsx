import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0636 } from '../barrel-components';

export interface InlineTermsCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function InlineTermsCheckbox({ label = 'InlineTermsCheckbox', defaultChecked = false, onChange }: InlineTermsCheckboxProps) {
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
