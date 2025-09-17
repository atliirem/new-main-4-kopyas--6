import React from "react";
import { StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRemoveArticle } from "./RemoveArticle";
import { Text } from "react-native";

const DeleteButton = ({ slug, onSuccess }) => {
  const remove = useRemoveArticle(slug, onSuccess);

  return (
    <TouchableOpacity style={styles.button}
     onPress={remove}>
      <Ionicons name="trash" size={24} style={{justifyContent: 'center', alignSelf: 'center', color: 'white'}}/>
      <Text style={{color: 'white', fontSize: 20}}>Delete Article</Text>
     
    </TouchableOpacity>
  );
};

export default DeleteButton;

const styles = StyleSheet.create({

button: { 
  
  backgroundColor: "rgba(0, 0, 0, 1)", 
  width: '80%',
  borderRadius: 30,
  borderColor: 'black',
  padding: 12,
  alignItems: "center" ,
   margin: 0,
   flexDirection: 'row',
    justifyContent: 'center',
     alignSelf: 'center'},
  buttonText: { color: "black", fontWeight: "bold" },
}
)