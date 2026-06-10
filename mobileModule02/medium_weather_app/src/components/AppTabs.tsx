import { NativeTabs } from "expo-router/unstable-native-tabs";
import { colors } from "@/constants/theme";

export default function AppTabs() {
  return (
    <NativeTabs
      backgroundColor={colors.background}
      indicatorColor={colors.backgroundLight}
      labelStyle={{
        default: { color: colors.textMuted },
        selected: { color: colors.primary },
      }}
      iconColor={{ selected: colors.primary }}
    >
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>Currently</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="target" md="target" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="today">
        <NativeTabs.Trigger.Label>Today</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf={{ default: "clock", selected: "clock.fill" }}
          md="today"
        />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="weekly">
        <NativeTabs.Trigger.Label>Weekly</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf={{ default: "calendar", selected: "calendar" }}
          md="calendar_view_week"
        />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
