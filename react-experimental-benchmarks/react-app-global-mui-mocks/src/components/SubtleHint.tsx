import { Typography } from '@mui/material';

export interface SubtleHintProps {
  text?: string;
}

export function SubtleHint({ text = 'SubtleHint' }: SubtleHintProps) {
  return <Typography>{text}</Typography>;
}
