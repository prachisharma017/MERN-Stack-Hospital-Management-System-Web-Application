import React from 'react'
import Hero from "../components/Hero";
import MessageForm from "../components/MessageForm";
import Departments from "../components/Departments";
const Home =() => {
  return (
    <>
      <Hero title={
          "Welcome to Medmanual | Your Trusted Heathcare Manager"
        }
        imageUrl={"/herologo.png"}/>
      <Departments />
      {/* <MessageForm /> */}
    </>
  )
}
export default Home;