import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Mic2, User, Volume2 } from "lucide-react";
import { useEffect, useRef } from "react";
import { Accent, Gender, VoiceCharacteristic } from "../backend";
import type { VoiceStyle } from "../backend";

interface VoiceStyleSelectorProps {
  voiceStyle: VoiceStyle;
  onChange: (style: VoiceStyle) => void;
}

export default function VoiceStyleSelector({
  voiceStyle,
  onChange,
}: VoiceStyleSelectorProps) {
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;
  const voiceStyleRef = useRef(voiceStyle);
  voiceStyleRef.current = voiceStyle;

  const gender = voiceStyle.gender;
  const characteristics = voiceStyle.characteristics;

  useEffect(() => {
    if (gender === Gender.female || gender === Gender.male) {
      if (characteristics !== VoiceCharacteristic.neutral) {
        onChangeRef.current({
          ...voiceStyleRef.current,
          characteristics: VoiceCharacteristic.neutral,
        });
      }
    }
  }, [gender, characteristics]);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <Mic2 className="h-5 w-5 text-anime-primary" />
        <h3 className="text-lg font-semibold">Voice Style Preferences</h3>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="p-4">
          <div className="mb-3 flex items-center gap-2">
            <User className="h-4 w-4 text-muted-foreground" />
            <Label className="text-sm font-medium">Gender</Label>
          </div>
          <RadioGroup
            value={voiceStyle.gender}
            onValueChange={(value) =>
              onChange({ ...voiceStyle, gender: value as Gender })
            }
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value={Gender.female} id="female" />
              <Label htmlFor="female" className="cursor-pointer font-normal">
                Female
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value={Gender.male} id="male" />
              <Label htmlFor="male" className="cursor-pointer font-normal">
                Male
              </Label>
            </div>
          </RadioGroup>
        </Card>

        <Card className="p-4">
          <div className="mb-3 flex items-center gap-2">
            <Volume2 className="h-4 w-4 text-muted-foreground" />
            <Label className="text-sm font-medium">Characteristic</Label>
          </div>
          <RadioGroup
            value={voiceStyle.characteristics}
            onValueChange={(value) =>
              onChange({
                ...voiceStyle,
                characteristics: value as VoiceCharacteristic,
              })
            }
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value={VoiceCharacteristic.soft} id="soft" />
              <Label htmlFor="soft" className="cursor-pointer font-normal">
                Soft
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem
                value={VoiceCharacteristic.neutral}
                id="neutral-char"
              />
              <Label
                htmlFor="neutral-char"
                className="cursor-pointer font-normal"
              >
                Neutral
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value={VoiceCharacteristic.deep} id="deep" />
              <Label htmlFor="deep" className="cursor-pointer font-normal">
                Deep
              </Label>
            </div>
          </RadioGroup>
        </Card>

        <Card className="p-4">
          <div className="mb-3 flex items-center gap-2">
            <Mic2 className="h-4 w-4 text-muted-foreground" />
            <Label className="text-sm font-medium">Accent</Label>
          </div>
          <RadioGroup
            value={voiceStyle.accent}
            onValueChange={(value) =>
              onChange({ ...voiceStyle, accent: value as Accent })
            }
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value={Accent.neutral} id="neutral-accent" />
              <Label
                htmlFor="neutral-accent"
                className="cursor-pointer font-normal"
              >
                Neutral
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value={Accent.american} id="american" />
              <Label htmlFor="american" className="cursor-pointer font-normal">
                American
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value={Accent.british} id="british" />
              <Label htmlFor="british" className="cursor-pointer font-normal">
                British
              </Label>
            </div>
          </RadioGroup>
        </Card>
      </div>
    </div>
  );
}
