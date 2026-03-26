import { Text, TextInput, View, type TextInputProps } from "react-native";

type CustomTextInputProps = {
  label: string;
} & TextInputProps;

export default function CustomTextInput({
  label,
  ...textInputProps
}: CustomTextInputProps) {
  return (
    <View style={{ gap: 6 }}>
      <Text>{label}</Text>
      <TextInput
        style={{
          borderWidth: 1,
          borderColor: "grey",
          borderRadius: 10,
          padding: 12,
        }}
        {...textInputProps}
      />
    </View>
  );
}
