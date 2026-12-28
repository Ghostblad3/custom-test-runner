import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';

export interface InlineAgreeCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function InlineAgreeCheckbox({ label = 'InlineAgreeCheckbox', defaultChecked = false, onChange }: InlineAgreeCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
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
  );
}
