import { useState } from 'react';
import { Rating, Stack, Typography } from '@mui/material';

export interface RatingInputProps {
  label: string;
  defaultValue?: number;
  onChange?: (value: number | null) => void;
}

export function RatingInput({ label, defaultValue = 0, onChange }: RatingInputProps) {
  const [value, setValue] = useState<number | null>(defaultValue);

  return (
    <Stack spacing={1}>
      <Typography component="legend">{label}</Typography>
      <Rating
        name={label}
        value={value}
        onChange={(_, next) => {
          setValue(next);
          onChange?.(next);
        }}
      />
    </Stack>
  );
}
