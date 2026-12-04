import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import type { ShoppingItem } from "../types/shopping";

type DeleteItemModalProps = {
  visible: boolean;
  item: ShoppingItem | null;
  onClose: () => void;
  onConfirm: () => void;
};

export default function DeleteItemModal({
  visible,
  item,
  onClose,
  onConfirm,
}: DeleteItemModalProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modalCard}>
          <Text style={styles.title}>Delete Item?</Text>

          <Text style={styles.message}>
            Are you sure you want to delete{" "}
            <Text style={styles.itemName}>{item?.name ?? "this item"}</Text>?
            This action cannot be undone.
          </Text>

          <Pressable
            style={styles.deleteButton}
            onPress={onConfirm}
            accessibilityRole="button"
            accessibilityLabel="Confirm deletion"
          >
            <Text style={styles.deleteButtonText}>Delete Item</Text>
          </Pressable>

          <Pressable
            style={styles.cancelButton}
            onPress={onClose}
            accessibilityRole="button"
            accessibilityLabel="Cancel deletion"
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
    backgroundColor: "#FEF2F2",
    borderRadius: 16,
    padding: 24,
    borderWidth: 1,
    borderColor: "#FECACA",
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#B91C1C",
  },
  message: {
    fontSize: 14,
    color: "#7F1D1D",
    lineHeight: 22,
    marginTop: 12,
    marginBottom: 24,
  },
  itemName: {
    color: "#991B1B",
    fontWeight: "700",
  },
  deleteButton: {
    backgroundColor: "#DC2626",
    borderRadius: 9,
    height: 50,
    alignItems: "center",
    justifyContent: "center",
  },
  deleteButtonText: {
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
    color: "#7F1D1D",
    fontSize: 14,
    fontWeight: "500",
  },
});
