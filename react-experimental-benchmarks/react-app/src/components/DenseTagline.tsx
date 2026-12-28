import { Typography } from '@mui/material';

export interface DenseTaglineProps {
  text?: string;
}

export function DenseTagline({ text = 'DenseTagline' }: DenseTaglineProps) {
  return <Typography>{text}</Typography>;
}
