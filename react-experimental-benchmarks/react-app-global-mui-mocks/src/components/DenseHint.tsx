import { Typography } from '@mui/material';

export interface DenseHintProps {
  text?: string;
}

export function DenseHint({ text = 'DenseHint' }: DenseHintProps) {
  return <Typography>{text}</Typography>;
}
