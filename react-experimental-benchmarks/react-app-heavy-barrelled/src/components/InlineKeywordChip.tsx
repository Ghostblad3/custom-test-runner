import { Chip } from '@mui/material';
import { Heavy0628 } from '../barrel-components';

export interface InlineKeywordChipProps {
  label?: string;
  onDelete?: () => void;
}

export function InlineKeywordChip({ label = 'InlineKeywordChip', onDelete }: InlineKeywordChipProps) {
  return (
    <>
      <Heavy0628 />
      {(
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  )}
    </>
  );
}
