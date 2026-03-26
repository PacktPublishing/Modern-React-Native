import { type ComponentProps } from "react";

import { Pressable, type PressableProps } from "react-native";

import { Ionicons } from "@expo/vector-icons";

type IconButtonProps = Omit<PressableProps, "children"> & {
  iconName: ComponentProps<typeof Ionicons>["name"];

  iconSize?: number;

  iconColor?: string;
};

export default function IconButton({
  iconName,

  iconSize = 24,

  iconColor = "gray",

  hitSlop = 8,

  ...pressableProps
}: IconButtonProps) {
  return (
    <Pressable hitSlop={hitSlop} {...pressableProps}>
      <Ionicons name={iconName} size={iconSize} color={iconColor} />
    </Pressable>
  );
}
