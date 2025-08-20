import {
  Text,
  Image,
  View,
  Switch,
  TouchableOpacity,
  TextInput,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import styles from "./Homestyle";
import batsinal from "../../../assets/batsinal.png";
import React from "react";

export default function Home() {
  const [ligado, setLigado] = React.useState(false);
  const [text, onChangeText] = React.useState("");
  const [number, onChangeNumber] = React.useState("");
  const [value, onChangeLabel] = React.useState("");
  const [inputValue, onChangeInput] = React.useState("");

  function handletouch() {
    setLigado(!ligado);
  }

  return (
    <View style={styles.container}>
      <Switch
        style={styles.nodisplay}
        value={ligado}
        onValueChange={handletouch}
      />

      <View style={styles.container2}>
        <TouchableOpacity
          onPress={handletouch}
          style={ligado ? styles.imgEfect1 : styles.imgEfect2}
        >
          <Image source={batsinal} />

          <Text style={ligado ? styles.nodisplay : styles.text}>
            activate bat signal
          </Text>
        </TouchableOpacity>

        <View style={ligado ? styles.formulario : styles.nodisplay}>
          <Text>Nome</Text>
          <TextInput
            style={styles.input}
            onChangeText={onChangeText}
            value={text}
          />

          <Text>Número</Text>
          <TextInput
            style={styles.input}
            onChangeText={onChangeNumber}
            value={number}
            placeholder="Digite seu número"
            keyboardType="numeric"
          />

          <Text>Localização</Text>
          <TextInput
            style={styles.input}
            onChangeText={onChangeInput}
            value={inputValue}
            placeholder="Onde você está?"
          />

          <Text>Observação</Text>
          <TextInput
            multiline
            numberOfLines={6}
            maxLength={100}
            onChangeText={(text) => onChangeLabel(text)}
            placeholder="Localização, nome do local, etc..."
            value={value}
            style={styles.boxtext}
          />
          <TouchableOpacity onPress={handletouch} style={styles.button}>
          <Text style={{ color: "white" }}>Enviar</Text>
        </TouchableOpacity>
        </View>

      </View>

      <StatusBar style="dark" />
    </View>
  );
}
