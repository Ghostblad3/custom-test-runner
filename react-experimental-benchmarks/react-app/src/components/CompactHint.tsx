import { Typography } from '@mui/material';

export interface CompactHintProps {
  text?: string;
}

export function CompactHint({ text = 'CompactHint' }: CompactHintProps) {
  return <Typography>{text}</Typography>;
}
