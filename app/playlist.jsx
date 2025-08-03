import { playerImage } from "@/constants/playerImages";
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import * as MediaLibrary from "expo-media-library";
import { useContext, useEffect, useState } from "react";
import { FlatList, ImageBackground, RefreshControl, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { AudioContext } from "../context/AudioContext";

export default function Playlist() {
    const navigation = useNavigation();
    const [musicFiles, setMusicFiles] = useState([]);
    const [refreshing, setRefreshing] = useState(false);
    const [permissionResponse, requestPermission] = MediaLibrary.usePermissions();
    const {
        playAudio,
        currentTrack,
        setMusicFiles: setContextMusicFiles,
        addToQueue,
        queue,
        removeFromQueue
    } = useContext(AudioContext);

    useEffect(() => {
        const loadMusicFiles = async () => {
            try {
                const storedMusic = await AsyncStorage.getItem("musicFiles");
                if (storedMusic) {
                    const parsedMusic = JSON.parse(storedMusic);
                    setMusicFiles(parsedMusic);
                    setContextMusicFiles(parsedMusic);
                    return;
                }
            } catch (error) {
                console.error("Error loading stored music files:", error);
            }
            fetchMusicFiles();
        };

        loadMusicFiles();
    }, []);

    const fetchMusicFiles = async () => {
        try {
            if (!permissionResponse?.granted) {
                const { status } = await requestPermission();
                if (status !== "granted") {
                    console.warn("Permission not granted.");
                    return;
                }
            }

            const media = await MediaLibrary.getAssetsAsync({ mediaType: "audio" });
            const sortedFiles = media.assets.sort((a, b) => a.filename.localeCompare(b.filename));

            setMusicFiles(sortedFiles);
            setContextMusicFiles(sortedFiles);
            await AsyncStorage.setItem("musicFiles", JSON.stringify(sortedFiles));
        } catch (error) {
            console.error("Error fetching music files:", error);
        }
    };

    const onRefresh = async () => {
        setRefreshing(true);
        try {
            setMusicFiles([]);
            setContextMusicFiles([]);
            await AsyncStorage.removeItem("musicFiles");

            await fetchMusicFiles();
        } catch (error) {
            console.error("Error during refresh:", error);
        }
        setRefreshing(false);
    };

    const handleTrackPress = (item) => {
        const index = musicFiles.findIndex((f) => f.id === item.id);
        playAudio(item.uri, index);
    };

    const handleAddToQueue = (item) => {
        addToQueue(item);
    };

    const handleRemoveFromQueue = (item) => {
        removeFromQueue(item.id);
    };

    const isInQueue = (item) => {
        return queue.some(queueItem => queueItem.id === item.id);
    };

    const handleGoBack = () => {
        navigation.goBack();
    };

    const renderTrackItem = ({ item }) => (
        <View style={[
            styles.itemContainer,
            currentTrack?.id === item.id ? styles.activeTrack : {}
        ]}>
            <TouchableOpacity
                onPress={() => handleTrackPress(item)}
                style={styles.trackInfo}
            >
                <Text style={styles.trackTitle} numberOfLines={1}>
                    {item.filename.replace(/\.[^/.]+$/, '')}
                </Text>
            </TouchableOpacity>

            <TouchableOpacity
                onPress={() => isInQueue(item) ? handleRemoveFromQueue(item) : handleAddToQueue(item)}
                style={[styles.queueButton, isInQueue(item) ? styles.removeFromQueueButton : styles.addToQueueButton]}
            >
                {isInQueue(item) ? (
                    <MaterialIcons name="playlist-remove" size={20} color="#000000" />
                ) : (
                    <MaterialIcons name="playlist-add" size={20} color="#000000" />
                )}
            </TouchableOpacity>
        </View>
    );

    return (
        <ImageBackground
            source={playerImage}
            resizeMode='cover'
            style={styles.image}
            blurRadius={25}
        >
            <View style={[StyleSheet.absoluteFillObject, styles.overlay]} />
            <View style={styles.container}>
                <View style={styles.topBar}>
                    <TouchableOpacity onPress={handleGoBack} style={styles.backButton}>
                        <MaterialIcons name="arrow-back" size={24} color="#FFFFFF" />
                    </TouchableOpacity>

                    <View style={styles.header}>
                        <Text style={styles.headerText}>Playlist</Text>
                        <Text style={styles.countText}>{musicFiles.length} songs</Text>
                            <Text style={styles.queueCountText}>{queue.length} in queue</Text>
                    </View>
                    <TouchableOpacity onPress={onRefresh} style={styles.backButton}>
                        <MaterialIcons name="refresh" size={24} color={'#ffffff'}></MaterialIcons>
                    </TouchableOpacity>
                </View>

                <FlatList
                    ListFooterComponent={
                        <Text style={styles.footerText}>
                            ~ Made with 🤍 by Cypher ~
                        </Text>
                    }
                    data={musicFiles}
                    keyExtractor={(item) => item.id}
                    renderItem={renderTrackItem}
                    contentContainerStyle={styles.listContainer}
                    showsVerticalScrollIndicator={false}
                    refreshControl={
                        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
                    }
                />
            </View>
        </ImageBackground>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 10,
        paddingTop: 50,
    },
    overlay: {
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        height: '100%',
        width: '100%',
        zIndex: 0
    },
    image: {
        flex: 1,
        textAlign: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
    },
    topBar: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 10,
        paddingHorizontal: 10,
    },
    backButton: {
        padding: 8,
        borderRadius: 20,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    header: {
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingVertical: 15,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255, 255, 255, 0.1)',
        marginBottom: 20,
    },
    headerComponent: {
        alignItems: 'center'
    },
    headerText: {
        fontSize: 24,
        fontWeight: 'bold',
        color: 'white',
        marginBottom: 5,
    },
    countText: {
        fontSize: 16,
        color: 'rgba(255, 255, 255, 0.8)',
    },
    queueCountText: {
        fontSize: 14,
        color: 'rgba(255, 255, 255, 0.6)',
        marginTop: 2,
    },
    itemContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 15,
        borderWidth: 1,
        borderColor: "rgba(1, 1, 1, 0.26)",
        marginBottom: 10,
        borderRadius: 15,
        backgroundColor: 'rgba(189, 189, 189, 0.15)',
    },
    activeTrack: {
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        borderColor: "rgba(255, 255, 255, 0.3)",
    },
    trackInfo: {
        flex: 1,
        paddingRight: 10,
    },
    trackTitle: {
        color: 'rgb(255,255,255)',
        fontSize: 16,
        fontWeight: '500',
    },
    queueButton: {
        padding: 8,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        minWidth: 36,
        minHeight: 36,
        backgroundColor: 'rgba(255, 255, 255, 0.8)',
    },
    addToQueueButton: {
        backgroundColor: 'rgba(255, 255, 255, 0.8)',
    },
    removeFromQueueButton: {
        backgroundColor: 'rgba(255, 255, 255, 0.8)',
    },
    listContainer: {
        paddingBottom: 100,
    },
    footerText: {
        textAlign: "center",
        color: 'rgb(255,255,255)',
        marginTop: 20,
        opacity: 0.7,
    },
});