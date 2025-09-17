import React, { useEffect, useState } from "react";
import { View, TextInput, Button, ActivityIndicator, Text, Alert, StyleSheet, TouchableOpacity } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import { useDispatch, useSelector } from "react-redux";
import { getArticleBySlug, updateArticle } from "../../api";
import DeleteButton from '../components/deleteButton'

const EditArticleScreen = () => {
  const route = useRoute();
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const { slug } = route.params ?? {};

  const article = useSelector(state => state.articles?.selectedArticle);
  const loading = useSelector(state => state.articles?.loading);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [body, setBody] = useState("");

  useEffect(() => {
    if (slug) {
      dispatch(getArticleBySlug(slug));
    } else {
      Alert.alert("Hata", "Slug bilgisi yok!");
    }
  }, [slug, dispatch]);

  useEffect(() => {
    if (article) {
      setTitle(article.title);
      setDescription(article.description);
      setBody(article.body);
    }
  }, [article]);

  const handleSave = () => {
    if (!title || !description || !body) {
      Alert.alert("Hata", "Lütfen tüm alanları doldurun!");
      return;
    }

    dispatch(updateArticle({ slug, title, description, body }))
      .unwrap()
      .then(() => {
        navigation.goBack(); 
      })
      .catch(err => Alert.alert("Hata", err.message));
  };

  if (loading) return <ActivityIndicator size="large" style={{ flex: 1, justifyContent: "center" }} />;
  if (!article) return <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
    <Text>Makale bulunamadı!</Text>
  </View>;

  return (
    <View style={{ flex: 1, padding: 20 }}>
     <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
       <Text style={styles.text}>Edit your article...</Text>
              <TouchableOpacity onPress={() => navigation.goBack()} style={styles.x}>
                <Text style={styles.textX}>X</Text>
              </TouchableOpacity>
              </View>

      <TextInput
        value={title}
        onChangeText={setTitle}
        placeholder="Title"
        style={styles.textinput1}
      />
      <TextInput
        value={description}
        onChangeText={setDescription}
        placeholder="Description"
        style={styles.textinput2}
      />
      <TextInput
        value={body}
        onChangeText={setBody}
        placeholder="Body"
        multiline
        style={styles.textinput3}
      />
   
      <TouchableOpacity style={styles.button}
       onPress={handleSave}>
        <Text style={styles.text}> ✔Save  </Text>
      </TouchableOpacity>
      <DeleteButton slug={slug}/>
    </View>
  );
};

export default EditArticleScreen;

const styles = StyleSheet.create({
  textinput1:{
    marginBottom: 12,
     borderWidth: 0.5, 
     padding: 12, 
     borderRadius: 6
  },
  textinput2:{
     marginBottom: 12,
      borderWidth: 0.5,
       padding: 12,
       borderRadius: 6
  },
  textinput3:{
    height: 450, 
    borderWidth: 0.5, 
    padding: 12,
    borderRadius: 6,
     textAlignVertical: 'top'
  },
  button:{
    borderWidth:1,
    width: '80%',
    height: 45,
    justifyContent: 'center',
    alignSelf: 'center',
    borderRadius: 30,


    margin: 8,
    backgroundColor: 'white'
    
  },
  text:{
    justifyContent: 'center',
    alignSelf: 'center',
    fontSize: 26,
    color: 'black',
    fontWeight: '400',
    margin: 4,

    

  },
  header:{
    fontSize: 30,
    margin: 4,
    fontFamily: 'Georgia',
    fontWeight: '300',
    fontStyle: 'italic'
    

 
  
    
  
  },
    textX: {
    justifyContent: 'center',
    alignSelf: 'center',
  },
   x: {
    borderWidth: 1,
    width: 21,
    height: 21,
    borderRadius: 4,
    justifyContent: 'center',
    backgroundColor: 'lightgrey',
    margin: 10,
  },

})

