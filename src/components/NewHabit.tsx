import { Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import BottomSheet, { BottomSheetBackdrop } from "@gorhom/bottom-sheet";
import { type ComponentProps, useRef } from "react";
import NewHabitForm from "./NewHabitForm";

const bottomSheetConfig = {
  sheet: {
    index: -1,
    snapPoints: ["75%"],
    enableDynamicSizing: false,
    enablePanDownToClose: true,
  } satisfies Omit<
    ComponentProps<typeof BottomSheet>,
    "ref" | "backdropComponent" | "children"
  >,

  backdrop: {
    appearsOnIndex: 0,

    disappearsOnIndex: -1,
  } satisfies Pick<
    ComponentProps<typeof BottomSheetBackdrop>,
    "appearsOnIndex" | "disappearsOnIndex"
  >,
} as const;

const fabConfig = {
  icon: {
    name: "add",

    size: 34,

    color: "white",
  } satisfies ComponentProps<typeof Ionicons>,
} as const;

export default function NewHabit() {
  const bottomSheetRef = useRef<BottomSheet>(null);

  return (
    <>
      <Pressable
        onPress={() => bottomSheetRef.current?.expand()}
        style={styles.floatingButton}
      >
        <Ionicons {...fabConfig.icon} />
      </Pressable>
      <BottomSheet
        ref={bottomSheetRef}
        {...bottomSheetConfig.sheet}
        backdropComponent={(props) => (
          <BottomSheetBackdrop {...props} {...bottomSheetConfig.backdrop} />
        )}
      >
        <NewHabitForm onSubmit={() => bottomSheetRef.current?.close()} />
      </BottomSheet>
    </>
  );
}

const styles = StyleSheet.create({
  floatingButton: {
    position: "absolute",
    bottom: 40,
    right: 20,
    backgroundColor: "#6B4FFE",
    padding: 10,
    borderRadius: 100,
  },
});
