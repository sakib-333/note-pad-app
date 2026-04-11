import React from 'react';
import { useTranslation } from 'react-i18next';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const Settings = () => {
    const { t, i18n } = useTranslation();

    const changeLanguage = (lng: string) => {
        i18n.changeLanguage(lng);
    };

    const currentLanguage = i18n.language;

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.content}>
                <Text style={styles.sectionTitle}>{t('language')}</Text>

                <View style={styles.languageContainer}>
                    <TouchableOpacity
                        style={[
                            styles.languageButton,
                            currentLanguage.startsWith('en') && styles.activeButton,
                        ]}
                        onPress={() => changeLanguage('en')}
                    >
                        <Text
                            style={[
                                styles.languageText,
                                currentLanguage.startsWith('en') && styles.activeText,
                            ]}
                        >
                            {t('english')}
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[
                            styles.languageButton,
                            currentLanguage.startsWith('bn') && styles.activeButton,
                        ]}
                        onPress={() => changeLanguage('bn')}
                    >
                        <Text
                            style={[
                                styles.languageText,
                                currentLanguage.startsWith('bn') && styles.activeText,
                            ]}
                        >
                            {t('bangla')}
                        </Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    content: {
        padding: 16,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 16,
        color: '#333',
    },
    languageContainer: {
        flexDirection: 'row',
        gap: 12,
    },
    languageButton: {
        flex: 1,
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#e5e7eb',
        alignItems: 'center',
        backgroundColor: '#f9fafb',
    },
    activeButton: {
        backgroundColor: '#007AFF',
        borderColor: '#007AFF',
    },
    languageText: {
        fontSize: 16,
        color: '#374151',
        fontWeight: '500',
    },
    activeText: {
        color: '#fff',
    },
});

export default Settings;