import React, { useEffect, useState } from 'react';
import { Button, FlatList, StyleSheet, Text, TextInput, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { addComment, getComments, removeComment } from '../../api'; // yorum işlemleri

const Comment = ({ route }) => {
  const slug = route?.params?.slug; // navigation parametresi
  const dispatch = useDispatch();
  const [text, setText] = useState('');

  const comments = useSelector((s) => s.comments.list); // slice initialState.list = []
  const isLoading = useSelector((s) => s.comments.isLoading);

  useEffect(() => {
    if (slug) {
      dispatch(getComments(slug));
    }
  }, [dispatch, slug]);

  const onSubmit = async () => {
    const body = text.trim();
    if (!body || !slug) return;
    await dispatch(addComment({ slug, body })).unwrap();
    setText('');
    dispatch(getComments(slug)); // yorum listesini yenile
  };

  const onDelete = async (commentId) => {
    if (!slug) return;
    await dispatch(removeComment({ slug, commentId }));
    dispatch(getComments(slug)); 
  };

  const renderItem = ({ item }) => (
    <View style={styles.commentBox}>
      <View style={{ flex: 1 }}>
        <Text style={styles.author}>@{item?.author?.username}</Text>
        <Text style={styles.body}>{item?.body}</Text>
      </View>
      <Button title="Sil" onPress={() => onDelete(item.id)} />
    </View>
  );

  if (!slug) {
    return (
      <View style={styles.container}>
        <Text>Yorumlar yüklenemedi. Geçersiz slug.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={comments}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderItem}
        ListEmptyComponent={
          <Text>{isLoading ? 'Yükleniyor...' : 'Henüz yorum yok.'}</Text>
        }
        contentContainerStyle={{ gap: 8 }}
      />

      <TextInput
        value={text}
        onChangeText={setText}
        placeholder="Yorum yaz..."
        style={styles.input}
        multiline
      />
      <Button title="Gönder" onPress={onSubmit} />
    </View>
  );
};

export default Comment;

const styles = StyleSheet.create({
  container: { padding: 16, gap: 12, flex: 1 },
  commentBox: {
    padding: 12,
    backgroundColor: '#f2f2f2',
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  author: { fontWeight: '600', marginBottom: 4 },
  body: { fontSize: 16 },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 6,
    padding: 10,
    minHeight: 44,
  },
});
