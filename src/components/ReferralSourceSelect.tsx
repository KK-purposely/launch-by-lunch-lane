import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";

export const REFERRAL_SOURCE_OPTIONS = [
  "LinkedIn",
  "Friend referral",
  "Previous attendee",
  "Google",
  "LLM search",
  "Luma",
] as const;

interface ReferralSourceSelectProps {
  id: string;
  value: string;
  onChange: (value: string) => void;
  className?: string;
  labelClassName?: string;
  triggerClassName?: string;
}

export default function ReferralSourceSelect({ id, value, onChange, className, labelClassName, triggerClassName }: ReferralSourceSelectProps) {
  return (
    <div className={cn("min-w-0", className)}>
      <Label id={`${id}-label`} htmlFor={id} className={labelClassName}>How did you find us?</Label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger id={id} aria-labelledby={`${id}-label`} className={cn("w-full min-w-0", triggerClassName)}>
          <SelectValue placeholder="Select one" />
        </SelectTrigger>
        <SelectContent>
          {REFERRAL_SOURCE_OPTIONS.map((option) => <SelectItem key={option} value={option}>{option}</SelectItem>)}
        </SelectContent>
      </Select>
    </div>
  );
}