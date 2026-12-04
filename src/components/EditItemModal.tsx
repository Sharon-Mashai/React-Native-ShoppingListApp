import { useEffect, useState } from "react";
import { Modal, Pressable,StyleSheet,Text, TextInput, View,} from "react-native";

import type { ShoppingItem } from "../types/shopping";

type EditItemModalProps = {
  visible: boolean;
  item: ShoppingItem | null;
  onClose: () => void;
  onSave: (id: string, name: string, quantity: number) => void;
};

export default function EditItemModal({
  visible,
  item,
  onClose,
  onSave,
}: EditItemModalProps) {
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [error, setError] = useState("");

  useEffect(() => {
    if (visible && item) {
      setName(item.name);
      setQuantity(String(item.quantity));
      setError("");
    }
  }, [visible, item]);

  const handleSave = () => {
    const trimmedName = name.trim();
    const parsedQuantity = Number(quantity);

    if (!trimmedName) {
      setError("Please enter an item name.");
      return;
    }

    if (
      !quantity.trim() ||
      !Number.isInteger(parsedQuantity) ||
      parsedQuantity <= 0
    ) {
      setError("Please enter a valid quantity greater than zero.");
      return;
    }

    if (item) {
      onSave(item.id, trimmedName, parsedQuantity);
    }
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modalCard}>
          <Text style={styles.title}>Edit Item</Text>
          <Text style={styles.subtitle}>
            Update your shopping item details.
          </Text>

          <Text style={styles.label}>Item name</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g. Milk"
            placeholderTextColor="#999999"
            value={name}
            onChangeText={setName}
            autoCapitalize="sentences"
            accessibilityLabel="Item name"
          />

          <Text style={styles.label}>Quantity</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter quantity"
            placeholderTextColor="#999999"
            value={quantity}
            onChangeText={setQuantity}
            keyboardType="number-pad"
            accessibilityLabel="Quantity"
          />

          {error ? <Text style={styles.error}>{error}</Text> : null}

          <Pressable
            style={styles.saveButton}
            onPress={handleSave}
            accessibilityRole="button"
            accessibilityLabel="Save changes"
          >
            <Text style={styles.saveButtonText}>Save Changes</Text>
          </Pressable>

          <Pressable
            style={styles.cancelButton}
            onPress={onClose}
            accessibilityRole="button"
            accessibilityLabel="Cancel editing"
          >
            <Text style={styles.cancelButtonText}>Cancel</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.45)",
    justifyContent: "center",
    padding: 24,
  },
  modalCard: {
    width: "100%",
    maxWidth: 420,
    alignSelf: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 24,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#111111",
  },
  subtitle: {
    fontSize: 14,
    color: "#777777",
    marginTop: 7,
    marginBottom: 24,
  },
  label: {
    fontSize: 13,
    fontWeight: "600",
    color: "#111111",
    marginBottom: 8,
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderColor: "#E5E5E5",
    borderRadius: 9,
    paddingHorizontal: 14,
    fontSize: 14,
    color: "#111111",
    marginBottom: 18,
  },
  error: {
    color: "#C62828",
    fontSize: 13,
    marginBottom: 14,
  },
  saveButton: {
    backgroundColor: "#111111",
    borderRadius: 9,
    height: 50,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 4,
  },
  saveButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "600",
  },
  cancelButton: {
    height: 46,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
  },
  cancelButtonText: {
    color: "#777777",
    fontSize: 14,
    fontWeight: "500",
  },
});
