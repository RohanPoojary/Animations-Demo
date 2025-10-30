import { DotLottie, type Dotlottie } from '@lottiefiles/dotlottie-react-native';
import { useEffect, useRef } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function Lottie() {
    const ref = useRef<Dotlottie>(null);

    function setStateMachine(key: string) {

        // ref.current?.stateMachineLoad("Robot");

        ref.current?.stateMachineFire(key);
        // ref.current?.stateMachineStart();
    }

    useEffect(() => {
        // Optionally load a specific animation or state machine
        ref.current?.play();
    }, []);

    return (
        <View style={styles.container}>
            <DotLottie
                ref={ref}
                source={require('../../assets/models/robot.lottie')}
                // source={require('../../assets/models/house.json')}
                // source={require('../../assets/models/house.lottie')}
                style={styles.box}
                loop={true}
                stateMachineId='StateMachine1'
                onLoadError={() => {
                    console.error("Lottie load error");
                }}
                onStateMachineStateEntered={(state) => {
                    console.log("Entered state:", state);
                }}
                onStateMachineTransition={(transition) => {
                    console.log("Transition:", transition);
                }}
                autoplay={false}
                onStateMachineStart={() => {
                    console.log("State machine started");
                }}
                onStateMachineCustomEvent={(event) => {
                    console.log("Custom event:", event);
                }}
                onStateMachineError={(error) => {
                    console.error("State machine error:", error);
                }}
            />
            <Button title="Play" onPress={() => ref.current?.play()} />
            <Button title="Pause" onPress={() => ref.current?.pause()} />
            <Button title="Stop" onPress={() => ref.current?.stop()} />
            <Text>Robot Lottie Animation</Text>
            <Button title="Tap" onPress={() => setStateMachine("Tap")} />
            <Button title="Close" onPress={() => setStateMachine("Close")} />
            <Button title="Idle" onPress={() => setStateMachine("Idle")} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    box: {
        width: 200,
        height: 200,
        marginVertical: 20,
    },
});