import { Typography } from '@mui/material';

export interface DenseBylineProps {
  text?: string;
}

export function DenseByline({ text = 'DenseByline' }: DenseBylineProps) {
  return <Typography>{text}</Typography>;
}
