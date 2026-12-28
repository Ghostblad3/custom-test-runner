import { Typography } from '@mui/material';

export interface PrimaryHintProps {
  text?: string;
}

export function PrimaryHint({ text = 'PrimaryHint' }: PrimaryHintProps) {
  return <Typography>{text}</Typography>;
}
