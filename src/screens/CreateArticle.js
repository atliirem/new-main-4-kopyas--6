import { StyleSheet, Text, TextInput, View, SafeAreaView, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useDispatch } from 'react-redux';
import { createArticle } from '../../api';
import { addArticle } from '../redux/Slice/ArticleSlice';

const CreateArticle = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [body, setBody] = useState('');

  const handleSave = () => {
    if (!title || !description || !body) {
      alert('Lütfen tüm alanları doldurun!');
      return;
    }

    dispatch(createArticle({ title, description, body }))
      .unwrap()
      .then((newArticle) => {
        dispatch(addArticle(newArticle)); 
        navigation.goBack(); 
      })
      .catch(err => alert('Hata: ' + err.message));
  };

  return (
    <SafeAreaView style={{top:30}}>
      <View style={styles.row}>
        <Text style={styles.text}>Create a new article...</Text>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.x}>
          <Text style={styles.textX}>X</Text>
        </TouchableOpacity>
      </View>

      <TextInput
        value={title}
        onChangeText={setTitle}
        placeholder='Enter your article title'
        style={styles.textinput2}
      />

      <TextInput
        value={description}
        onChangeText={setDescription}
        placeholder='Enter your article description'
        style={styles.textinput2}
      />

      <TextInput
        style={styles.textInput}
        value={body}
        onChangeText={setBody}
        placeholder='Enter your article'
        multiline
      />

      <TouchableOpacity onPress={handleSave} style={styles.buttonSave}>
        <Text style={{ justifyContent: 'center', alignSelf: 'center' }}>Save</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default CreateArticle;

const styles = StyleSheet.create({
  textInput: {
    borderWidth: 1,
    width: '90%',
    borderRadius: 15,
    height: 400,
    margin: 10,
    textAlignVertical: 'top',
    padding: 8,
  },
  text: {
    fontSize: 20,
    fontFamily: 'Georgia',
    margin: 10,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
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
  textX: {
    justifyContent: 'center',
    alignSelf: 'center',
  },
  buttonSave: {
    borderWidth: 1,
    width: '40%',
    height: 30,
    borderRadius: 5,
    justifyContent: 'center',
    alignSelf: 'center',
    margin: 20,
    backgroundColor: 'lightgrey',
  },
  textinput2: {
    width: '90%',
    height: 40,
    borderWidth: 1,
    borderRadius: 15,
    margin: 10,
    padding: 8,
  },
});
