import { MaterialCommunityIcons } from '@expo/vector-icons';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View, ViewStyle } from 'react-native';

interface SidebarNavItemProps {
    icon: keyof typeof MaterialIcons.glyphMap | keyof typeof MaterialCommunityIcons.glyphMap;
    iconColor?: string;
    label: string;
    count?: number;
    onPress: () => void;
    showBorder?: boolean;
    hideCount?: boolean;
    iconType?: 'MaterialIcons' | 'MaterialCommunityIcons';
    style?: ViewStyle;
}

const SidebarNavItem: React.FC<SidebarNavItemProps> = ({
    icon,
    iconColor = '#555',
    label,
    count,
    onPress,
    showBorder = false,
    hideCount = false,
    iconType = 'MaterialIcons',
    style,
}) => {
    return (
        <TouchableOpacity onPress={onPress} style={[styles.drawerInfoItem, style]}>
            <View style={styles.infoLeft}>
                {iconType === 'MaterialIcons' ? (
                    <MaterialIcons name={icon as keyof typeof MaterialIcons.glyphMap} size={22} color={iconColor} />
                ) : (
                    <MaterialCommunityIcons name={icon as keyof typeof MaterialCommunityIcons.glyphMap} size={22} color={iconColor} />
                )}
                <View
                    style={[
                        styles.contentContainer,
                        showBorder && styles.borderBottom,
                    ]}
                >
                    <View style={styles.labelContainer}>
                        <Text style={styles.drawerInfoText}>{label}</Text>
                    </View>
                    {!hideCount && count !== undefined && (
                        <Text style={styles.drawerInfoCount}>{count}</Text>
                    )}
                </View>
            </View>
        </TouchableOpacity>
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