import { NativeTabs } from "expo-router/unstable-native-tabs";

import { colors } from "@/constants/theme";

export default function TabsLayout() {
  return (
    <NativeTabs
      backgroundColor={colors.backgroundLight}
      indicatorColor={colors.backgroundLight}
      labelStyle={{ selected: { color: colors.text } }}
      rippleColor={colors.backgroundLight}
      iconColor={{ default: colors.text, selected: colors.accent }}
    >
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>Agenda</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf={{
            default: "rectangle.on.rectangle.angled",
            selected: "rectangle.on.rectangle.angled",
          }}
          md={{ default: "note_stack", selected: "note_stack" }}
        />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="profile">
        <NativeTabs.Trigger.Label>Profile</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf={{ default: "person", selected: "person.fill" }}
          md={{ default: "person", selected: "person" }}
        />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
