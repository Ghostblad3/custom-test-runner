import { Chip } from '@mui/material';
import { Heavy0483 } from '../barrel-components';

export interface InlineSkillChipProps {
  label?: string;
  onDelete?: () => void;
}

export function InlineSkillChip({ label = 'InlineSkillChip', onDelete }: InlineSkillChipProps) {
  return (
    <>
      <Heavy0483 />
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
