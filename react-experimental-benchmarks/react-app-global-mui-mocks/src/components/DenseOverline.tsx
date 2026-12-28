import { Typography } from '@mui/material';

export interface DenseOverlineProps {
  text?: string;
}

export function DenseOverline({ text = 'DenseOverline' }: DenseOverlineProps) {
  return <Typography>{text}</Typography>;
}
