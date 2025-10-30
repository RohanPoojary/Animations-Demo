import React from "react";
import { Button, Dimensions, View } from "react-native";
import {
    Animator,
    Camera,
    DefaultLight,
    FilamentScene,
    FilamentView,
    Model,
    useCameraManipulator
} from "react-native-filament";
// import { Gesture, GestureDetector, GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaView } from "react-native-safe-area-context";
// import MyModel from "../../assets/models/tesla_model_3_realistic_graphics.glb";
import { useState } from "react";
// import MyModel from "../../assets/models/helicopter.glb";
import MyModel from "../../assets/models/house-clean.glb";


function Scene({ runAnimation = true }) {

    const cameraManipulator = useCameraManipulator({
        orbitHomePosition: [0, 0, 0], // "Camera location"
        targetPosition: [0, 0, 0], // "Looking at"
        orbitSpeed: [0.003, 0.003],
    })


    const viewHeight = Dimensions.get('window').height;

    // const panGesture = Gesture.Pan()
    //     .onBegin((event) => {
    //         const yCorrected = viewHeight - event.translationY
    //         cameraManipulator?.grabBegin(event.translationX, yCorrected, false) // false means rotation instead of translation
    //     })
    //     .onUpdate((event) => {
    //         const yCorrected = viewHeight - event.translationY
    //         cameraManipulator?.grabUpdate(event.translationX, yCorrected)
    //     })
    //     .onEnd(() => {
    //         cameraManipulator?.grabEnd()
    //     })

    console.log("Rendering scene", MyModel);


    return (

        <FilamentView style={{ flex: 1 }}>
            {/* 💡 A light source, otherwise the scene will be black */}
            <DefaultLight />

            {/* 📦 A 3D model */}
            <Model scale={[0.01, 0.01, 0.01]} source={MyModel} >
                {runAnimation && <Animator
                    animationIndex={0}
                    transitionDuration={1000}
                    onAnimationsLoaded={(animator) => {
                    }}
                />}
            </Model>

            {/* 📹 A camera through which the scene is observed and projected onto the view */}
            <Camera cameraManipulator={cameraManipulator} />
        </FilamentView>
    )
}

function MyScene() {

    const [animationState, setAnimationState] = useState(true);

    return (
        <View style={{ flex: 1 }}>
            <FilamentScene>
                {/* 🏞️ A view to draw the 3D content to */}
                <Scene runAnimation={animationState} />
            </FilamentScene>
            <Button title={animationState ? "Pause" : "Play"} onPress={() => setAnimationState(!animationState)} />
        </View>
    );
}

export default function Index() {
    return <SafeAreaView style={{ flex: 1, padding: 16 }}>
        <MyScene />
    </SafeAreaView>
}