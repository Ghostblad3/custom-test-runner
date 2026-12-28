import { Typography } from '@mui/material';
import { Heavy0814 } from '../barrel-components';

export interface SoftExcerptProps {
  text?: string;
}

export function SoftExcerpt({ text = 'SoftExcerpt' }: SoftExcerptProps) {
  return (
    <>
      <Heavy0814 />
      {<Typography>{text}</Typography>}
    </>
  );
}
