import 'react-native-url-polyfill/auto'
import { Client, Account,Avatars,Databases } from "react-native-appwrite"

export const client = new Client()

client
  .setEndpoint("https://cloud.appwrite.io/v1")
  .setProject("69b11fde0027ea5197dc")
  .setPlatform("dev.shantanu.shelfie")

export const account = new Account(client)
export const avatars = new Avatars(client)
export const databases= new Databases(client)