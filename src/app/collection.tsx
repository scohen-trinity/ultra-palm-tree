import { CollectionRow } from "@/components/collection-row";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { BottomTabInset, MaxContentWidth, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { Platform, ScrollView, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function CollectionScreen() {
    const theme = useTheme();
    const safeAreaInsets = useSafeAreaInsets();
    const insets = {
        ...safeAreaInsets,
        bottom: safeAreaInsets.bottom + BottomTabInset + Spacing.three,
    };

    const contentPlatformStyle = Platform.select({
        android: {
            paddingTop: insets.top,
            paddingLeft: insets.left,
            paddingRight: insets.right,
            paddingBottom: insets.bottom,
        },
        web: {
            paddingTop: Spacing.six,
            paddingBottom: Spacing.four,
        },
    });

    return (
        <ThemedView style={[styles.contentContainer, contentPlatformStyle]}>
            <ThemedView style={styles.titleContainer}>
                <ThemedText type="subtitle">Collections</ThemedText>
            </ThemedView>
            <ScrollView
                contentContainerStyle={[styles.innerContentContainer]}>
                <ThemedView>
                    <CollectionRow title="My first collection"></CollectionRow>
                </ThemedView>
                <ThemedView>
                    <CollectionRow title="My second collection"></CollectionRow>
                </ThemedView>
            </ScrollView>
        </ThemedView >
    )
}

const styles = StyleSheet.create({
    scrollView: {
        flex: 1,
    },
    contentContainer: {
        flexDirection: 'column',
        justifyContent: 'center',
    },
    innerContentContainer: {
        maxWidth: MaxContentWidth,
        flexGrow: 1,
        flexDirection: 'column',
        alignItems: 'center',
        gap: Spacing.three,
    },
    titleContainer: {
        gap: Spacing.three,
        alignItems: "center",
        paddingHorizontal: Spacing.four,
        paddingVertical: Spacing.six,
    }
})