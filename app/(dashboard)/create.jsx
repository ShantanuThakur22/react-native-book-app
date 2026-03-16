import {
  View,
  Text,
  StyleSheetKeyboard,
  StyleSheet,
  TouchableWithoutFeedback,
  Keyboard
} from "react-native";
import React, { useState } from "react";
import ThemedView from "../../components/ThemedView";
import ThemedText from "../../components/ThemedText";
import { Spacer } from "../../components/Spacer";
import { useBook } from "../hooks/useBooks";
import { useRouter } from "expo-router";
import ThemedTextInput from "../../components/ThemedTextInput";
import ThemedButton from "../../components/ThemedButton";
import { Colors } from "../../constants/Color";

const Create = () => {
  const [title,setTitle] = useState("")
  const [author,setAuthor] = useState("")
  const [description,setDescription] = useState("")
  const [loading,setLoading]= useState(false)

  const {createBook}=useBook()
  const router= useRouter()

  const handleSubmit= async ()=>{
    if(!title.trim() || !author.trim() || !description.trim()) return

    setLoading(true)

    await createBook({title,author,description})

    setTitle("")
    setAuthor("")
    setDescription("")

    //redirect
    router.replace('/books')

    //reset loading state
    setLoading(false)
  }
  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <ThemedView style={styles.container}>
       
        <ThemedText title={true} style={styles.heading}>
          Add a new Book
        </ThemedText>
        <Spacer/>
        <ThemedTextInput
          style={styles.input}
          placeholder="Book Title"
          value={title}
          onChangeText={setTitle}
        />
        <Spacer/>
        <ThemedTextInput
          placeholder="Author Name"
          style={styles.input}
          value={author}
          onChangeText={setAuthor}
        />
        <Spacer/>
        <ThemedTextInput
          placeholder="Book Description"
          style={styles.input}
          value={description}
          onChangeText={setDescription}
          multiline={true}
        />

          <Spacer/>

        <ThemedButton onPress={handleSubmit} disabled={loading}>
          <Text style={{color:"#fff"}}>
            {loading? "saving...":"create book"}
          </Text>

        </ThemedButton>

        <Spacer height={100} />
      </ThemedView>
    </TouchableWithoutFeedback>
  )
};

export default Create;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  },
  title: {
    textAlign: "center",
    fontSize: 18,
    marginBottom: 30
  },
  error: {
    color: Colors.warning,
    padding: 10,
    backgroundColor: '#f5c1c8',
    borderColor: Colors.warning,
    borderWidth: 1,
    borderRadius: 6,
    marginHorizontal: 10,
  }
})
