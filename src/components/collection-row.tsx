import { View } from "react-native"
import { ThemedText } from "./themed-text"

type CollectionRowProps = {
    title: string,
}

export function CollectionRow({ title = 'New Collection' }: CollectionRowProps) {
    return (
        <View>
            <ThemedText type="small">{title}</ThemedText>
        </View>
    )
}