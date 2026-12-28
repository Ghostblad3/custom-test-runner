import { Typography } from '@mui/material';

export interface DensePrefaceProps {
  text?: string;
}

export function DensePreface({ text = 'DensePreface' }: DensePrefaceProps) {
  return <Typography>{text}</Typography>;
}
