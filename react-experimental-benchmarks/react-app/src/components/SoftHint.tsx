import { Typography } from '@mui/material';

export interface SoftHintProps {
  text?: string;
}

export function SoftHint({ text = 'SoftHint' }: SoftHintProps) {
  return <Typography>{text}</Typography>;
}
