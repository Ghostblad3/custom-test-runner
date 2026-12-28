import { Typography } from '@mui/material';

export interface StackedBylineProps {
  text?: string;
}

export function StackedByline({ text = 'StackedByline' }: StackedBylineProps) {
  return <Typography>{text}</Typography>;
}
