import { Typography } from '@mui/material';

export interface StackedOverlineProps {
  text?: string;
}

export function StackedOverline({ text = 'StackedOverline' }: StackedOverlineProps) {
  return <Typography>{text}</Typography>;
}
