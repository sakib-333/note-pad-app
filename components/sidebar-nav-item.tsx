import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface SidebarNavItemProps {
    icon: keyof typeof MaterialIcons.glyphMap;
    iconColor?: string;
    label: string;
    count: number;
    onPress: () => void;
    showBorder?: boolean;
}

const SidebarNavItem: React.FC<SidebarNavItemProps> = ({
    icon,
    iconColor = '#555',
    label,
    count,
    onPress,
    showBorder = false,
}) => {
    return (
        <View style={styles.drawerInfoItem}>
            <View style={styles.infoLeft}>
                <MaterialIcons name={icon} size={22} color={iconColor} />
                <View
                    style={[
                        styles.contentContainer,
                        showBorder && styles.borderBottom,
                    ]}
                >
                    <TouchableOpacity onPress={onPress} style={styles.labelContainer}>
                        <Text style={styles.drawerInfoText}>{label}</Text>
                    </TouchableOpacity>
                    <Text style={styles.drawerInfoCount}>{count}</Text>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    drawerInfoItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 15,
        paddingLeft: 12,
    },
    infoLeft: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    contentContainer: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 14,
    },
    labelContainer: {
        flex: 1,
    },
    borderBottom: {
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: '#ccc',
    },
    drawerInfoText: {
        fontSize: 16,
        color: '#444',
        fontWeight: '500',
    },
    drawerInfoCount: {
        fontSize: 14,
        color: '#666',
        fontWeight: '600',
    },
});

export default SidebarNavItem;