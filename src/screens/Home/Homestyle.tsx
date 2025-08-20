import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",

  },
  container2: {
    position: "absolute",
    width: "100%",
    height: "100%",
    padding: 20,
  },
  text: {
    fontSize: 25,
    color: "#fff",
    fontWeight: "bold",
    paddingVertical: 5,
    paddingHorizontal: 20,
    backgroundColor: "#000",
    borderRadius: 10,
    alignSelf: "center",
  },
  nodisplay: {
    display: "none",
  },
  imgEfect1: {
    transform: [{ scale: 0.5 }],
    alignSelf: "flex-start",

  },
  imgEfect2: {
    flex: 1,
    alignItems: "center",
    justifyContent: "space-evenly",
  }
  ,formulario:{
    padding: 10,
    height: "80%",
},
input: {
    height: 40,
    width: '90%',
    margin: 15,
    borderWidth: 2,
    borderColor: 'black',
    padding: 10,
    borderRadius: 5,
  },
boxtext:{
    flexGrow: 1,
    textAlignVertical: 'top',
    width: '90%',
    margin: 15,
    borderWidth: 2,
    borderColor: 'black',
    padding: 10,
    borderRadius: 5,
  }, 
  button:{ 
    padding: 10,
    backgroundColor: 'black',
    borderRadius: 5,
    borderColor: 'yellow',
    borderWidth: 2,
    color: '#fff',
    alignItems: 'center', 
  }
});

export default styles;
