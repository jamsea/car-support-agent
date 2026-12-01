import {
  Select,
  SelectContent,
  SelectGuide,
  SelectItem,
  SelectTrigger,
  SelectValue,
  usePipecatConnectionState,
} from '@pipecat-ai/voice-ui-kit';

import { VOICES, type VoiceId } from '../config';

interface VoiceSelectProps {
  voice: VoiceId;
  onVoiceChange: (voice: VoiceId) => void;
}

// The voice is sent when the call starts, so it is locked during a call.
export const VoiceSelect = ({ voice, onVoiceChange }: VoiceSelectProps) => {
  const { isDisconnected } = usePipecatConnectionState();

  return (
    <Select
      value={voice}
      onValueChange={(value) => onVoiceChange(value as VoiceId)}
      disabled={!isDisconnected}>
      <SelectTrigger size="lg">
        <SelectGuide>Voice</SelectGuide>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {VOICES.map(({ id, label }) => (
          <SelectItem key={id} value={id}>
            {label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};
