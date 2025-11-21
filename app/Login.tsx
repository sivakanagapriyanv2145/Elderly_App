import { ImageBackground,Text,View,Image, } from "react-native";
import { Button } from "react-native-paper";
import React from "react";
import { useRouter } from "expo-router";
export default function Login() {
  const router= useRouter();
  return (
    <ImageBackground
      source={require('../assets/images/login.jpg')}
      style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}
    >
      <View>
       <Image source={require('../assets/images/logo.png')} style={{height:"35%",width:250,alignSelf:"center",resizeMode: "contain",marginBottom:"40%"}}/>
       <Text style={{color:"white",fontWeight:"800",fontSize:25,marginLeft:10}}>   {"\t"}  You're Never Alone {"\n"}        Help is Nearby</Text>
        <Text style={{color:"white",fontWeight:"400",fontSize:16}}>    Describe the best caregiver near you</Text>
        <View style={{
            flexDirection: "row",
            justifyContent: "space-between",
                        width: "80%",
          }}>
    <Button
  mode="contained"
  contentStyle={{ justifyContent: "center", alignItems: "center", height: 50,marginLeft:20}}
  labelStyle={{ textAlign: "center", fontSize: 16 }}
  style={{
    marginTop: 20,
    borderRadius: 10,
    width: "50%",
 
    flexDirection:"row",
    
    backgroundColor: "#FF69B4",
  }}
  onPress={()=>router.push("Signup")}
>
  Sign Up  
</Button>
<Button
  mode="outlined"
  contentStyle={{ justifyContent: "center", alignItems: "center", height: 50 }}
  labelStyle={{ textAlign: "center", fontSize: 16,color:"white" }}
  style={{
    marginTop: 20,
    borderRadius: 10,
    width: "50%",
       marginLeft:10,
    borderColor:"white"


  }}
  onPress={()=>router.push("Signin")}
>
 Sign In
</Button>
</View>
      </View>
      
    </ImageBackground>
  );
}
