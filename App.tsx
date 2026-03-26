import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { Suspense } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import HabitList from "./src/components/HabitList";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import NewHabit from "./src/components/NewHabit";
import { SQLiteProvider } from "expo-sqlite";
import { initHabitLogsDb } from "./src/store/habitLogsDb";
import { useHabitsStore } from "./src/store/habitsStore";

export default function App() {
  const hasHydrated = useHabitsStore((state) => state.hasHydrated);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <Suspense fallback={<Text>Loading...</Text>}>
          <SQLiteProvider databaseName="habit_tracker_1.db" onInit={initHabitLogsDb} useSuspense>
            <SafeAreaView style={styles.container}>
              {hasHydrated ? (
                <>
                  <HabitList />
                  <NewHabit />
                </>
              ) : (
                <View style={styles.loaderContainer}>
                  <ActivityIndicator size="large" />
                </View>
              )}
            </SafeAreaView>
          </SQLiteProvider>
        </Suspense>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 10,
  },
  loaderContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
