import React, { useState } from 'react';
import {
    Alert,
    Modal,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    TouchableWithoutFeedback,
    View,
} from 'react-native';

interface AddNewCategoryModalProps {
    visible: boolean;
    onClose: () => void;
    onAdd: (name: string) => void;
    existingCategories: string[];
}

const AddNewCategoryModal: React.FC<AddNewCategoryModalProps> = ({
    visible,
    onClose,
    onAdd,
    existingCategories,
}) => {
    const [newCategoryName, setNewCategoryName] = useState('');

    const handleAdd = () => {
        const trimmedName = newCategoryName.trim();
        if (trimmedName === '') {
            Alert.alert('Error', 'Category name cannot be empty');
            return;
        }

        if (existingCategories.some(cat => cat.toLowerCase() === trimmedName.toLowerCase())) {
            Alert.alert('Error', 'This category already exists');
            return;
        }

        onAdd(trimmedName);
        setNewCategoryName('');
        onClose();
    };

    const handleClose = () => {
        setNewCategoryName('');
        onClose();
    };

    return (
        <Modal
            visible={visible}
            transparent
            animationType="fade"
            onRequestClose={handleClose}
        >
            <TouchableWithoutFeedback onPress={handleClose}>
                <View style={styles.modalOverlay}>
                    <TouchableWithoutFeedback>
                        <View style={styles.addCategoryModal}>
                            <Text style={styles.modalTitle}>New Category</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="Category folder name"
                                value={newCategoryName}
                                onChangeText={setNewCategoryName}
                                autoFocus
                                placeholderTextColor="#999"
                            />
                            <View style={styles.modalButtons}>
                                <TouchableOpacity onPress={handleClose}>
                                    <Text style={styles.cancelButton}>Cancel</Text>
                                </TouchableOpacity>
                                <TouchableOpacity onPress={handleAdd}>
                                    <Text style={styles.okButton}>Ok</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </TouchableWithoutFeedback>
                </View>
            </TouchableWithoutFeedback>
        </Modal>
    );
};

const styles = StyleSheet.create({
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    addCategoryModal: {
        width: '80%',
        backgroundColor: 'white',
        borderRadius: 12,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    modalTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 15,
        color: '#333',
    },
    input: {
        borderBottomWidth: 1,
        borderBottomColor: '#007AFF',
        paddingVertical: 8,
        fontSize: 16,
        marginBottom: 20,
        color: '#333',
    },
    modalButtons: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        gap: 20,
    },
    cancelButton: {
        fontSize: 16,
        color: '#666',
        fontWeight: '600',
    },
    okButton: {
        fontSize: 16,
        color: '#007AFF',
        fontWeight: 'bold',
    },
});

export default AddNewCategoryModal;
