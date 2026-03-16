import { createContext, useEffect, useState } from "react";
import { account } from "../../lib/appwrite";
import { ID } from "react-native-appwrite";

export const UserContext= createContext({})

export const UserProvider= ({children})=>{
  const [user,setUser]= useState(null) //Stores the current logged-in user.
  const[authChecked,setAuthChecked]= useState(false)

  async function logging(email,password){
    try {
      await account.createEmailPasswordSession(email,password)
      const response= await account.get()
      setUser(response)
    } catch (error) {
      throw error
    }
  }
  async function register(email,password){
    try {
      await account.create(ID.unique(),email,password)
      await logging(email,password)
    } 
    catch (error) {
      throw error
    }
  }
  async function logout(){
    await account.deleteSession("current")
    setUser(null)
  }
  async function getInitialUserValue(){
    try {
      const response= await account.get()
    setUser(response)
    } catch (error) {
      setUser(null)
    }
    finally{
      setAuthChecked(true)
    }
  }

  useEffect(()=>{
    getInitialUserValue()
  },[])

  return (
    <UserContext.Provider value={{user,logging,logout,register,authChecked}}>
      {children}
    </UserContext.Provider>
  )
}