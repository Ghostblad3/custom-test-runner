import { Chip } from '@mui/material';

export interface BorderedEmailChipProps {
  label?: string;
  onDelete?: () => void;
}

export function BorderedEmailChip({ label = 'BorderedEmailChip', onDelete }: BorderedEmailChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
