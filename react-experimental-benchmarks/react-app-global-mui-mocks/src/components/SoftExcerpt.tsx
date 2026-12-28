import { Typography } from '@mui/material';

export interface SoftExcerptProps {
  text?: string;
}

export function SoftExcerpt({ text = 'SoftExcerpt' }: SoftExcerptProps) {
  return <Typography>{text}</Typography>;
}
