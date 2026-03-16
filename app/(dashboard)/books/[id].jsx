import { StyleSheet,Text } from "react-native"
import ThemedView from "../../../components/ThemedView"
import ThemedText from "../../../components/ThemedText"
import ThemedCard from "../../../components/ThemedCard"
import ThemedButton from "../../../components/ThemedButton"
import { useLocalSearchParams, useRouter } from "expo-router"
import { useEffect, useState } from "react"
import { useBook } from "../../hooks/useBooks";
import { Spacer } from "../../../components/Spacer"
import ThemeLoader from "../../../components/ThemeLoader"
import { Colors } from "../../../constants/Color"

const BookDetails= ()=>{
  const [book,setBook]= useState(null)
  const {id}=useLocalSearchParams()

  const {fetchBookById,deleteBook}= useBook()
  const router= useRouter()

  const handleDelete= async()=>{
    await deleteBook(id)
    setBook(null)
    router.replace('/books')
  }

  useEffect(()=>{
    async function loadBook() {
      const response= await fetchBookById(id)
      setBook(response)
    }
    loadBook()
  },[id])

  if(!book) {
    return(
      <ThemedView safe={true} style={styles.container}>
        <ThemeLoader/>
      </ThemedView>
    )
  }
    return(
        <ThemedView
        safe={true} style={styles.container}
        >
          <ThemedCard style={styles.card}>
            <ThemedText style={styles.title}>{book.title}</ThemedText>
          <ThemedText style={styles.author}>{book.author}</ThemedText>
          <Spacer/>

          <ThemedText title={true}>Book Description:</ThemedText>
          <Spacer height={10}/>
          <ThemedText >{book.description}</ThemedText>
          </ThemedCard>

          <ThemedButton style={styles.delete} onPress={handleDelete}>
            <Text style={{color:'#fff', textAlign:'center'}} >
              Delete
            </Text>
          </ThemedButton>
        </ThemedView>
    )
}

export default BookDetails

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "stretch",
  },
  title: {
    fontSize: 22,
    marginVertical: 10,
  },
  card: {
    margin: 20
  },delete: {
    marginTop: 40,
    backgroundColor: Colors.warning,
    width: 200,
    alignSelf: "center",
  }
})