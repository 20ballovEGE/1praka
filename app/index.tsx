import { styles } from "@/static/styles";
import { StatusBar } from 'expo-status-bar';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="auto" />
      <View style={styles.card}>
        <Image
          style={styles.avatar}
          source={require('@/assets/images/ava.jpg')}
        />
        <View style={styles.textContainer}>
          <Text style={styles.name}>Евгений Афанасьев</Text>
          <Text style={styles.title}>3D modeler</Text>
          <Text style={styles.bio}>
            Занимаюсь моделированием и создание 3д сцен.
            Активно учусь программированию и видео монтажу.
          </Text>
        </View>
        <View style={styles.skillsContainer}>
          <Text style={styles.skill}>JavaScript</Text>
          <Text style={styles.skill}>React</Text>
          <Text style={styles.skill}>Blender</Text>
          <Text style={styles.skill}>Node.js</Text>
          <Text style={styles.skill}>Photoshop</Text>
          <Text style={styles.skill}>After Efects</Text>
          <Text style={styles.skill}>OpenIV</Text>
        </View>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Subscribe</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
