import { Typography } from '@mui/material';

export interface SubtleExcerptProps {
  text?: string;
}

export function SubtleExcerpt({ text = 'SubtleExcerpt' }: SubtleExcerptProps) {
  return <Typography>{text}</Typography>;
}
