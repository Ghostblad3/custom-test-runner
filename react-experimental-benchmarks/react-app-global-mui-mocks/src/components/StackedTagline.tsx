import { Typography } from '@mui/material';

export interface StackedTaglineProps {
  text?: string;
}

export function StackedTagline({ text = 'StackedTagline' }: StackedTaglineProps) {
  return <Typography>{text}</Typography>;
}
