import React from "react";
import { View, Image,TextInput} from "react-native";
import { Text,Button  } from "react-native-paper";
import { useRouter } from "expo-router";

export default function Signin() {
    const router=useRouter();
  return (
    <View style={{ flex: 1 ,backgroundColor:"white"}}>
      <Image
        source={require("../assets/images/signin.jpg")}
        style={{
          width: "100%",
          height: "40%",
          resizeMode: "cover",
        }}
      />
      
      <Text style={{color:"white",fontSize:25,position:"absoulte",bottom:"25%",fontWeight:"700"}}>Welcome</Text>
      <Text style={{color:"white",fontSize:15,position:"absoulte",bottom:"25%",fontWeight:"700"}}>Be two before alone!</Text>
      
      <Text style={{ textAlign: "center", fontSize: 25,fontWeight:"700" }}>Sign In</Text>
       <TextInput placeholder="Name" style={{width:"70%",borderWidth:1,marginLeft:50,marginTop:20,borderRadius:10,borderBlockColor:"yellow",height:"6%"}}/>
      <TextInput placeholder="username" style={{width:"70%",borderWidth:1,marginLeft:50,marginTop:20,borderRadius:10,borderBlockColor:"yellow",height:"6%"}}/>
       <TextInput placeholder="Password" style={{width:"70%",borderWidth:1,marginLeft:50,marginTop:20,borderRadius:10,borderBlockColor:"yellow",height:"6%"}}/>
         <Button
  mode="contained"
  contentStyle={{ justifyContent: "center", alignItems: "center", height: 50,marginLeft:20}}
  labelStyle={{ textAlign: "center", fontSize: 16}}
  style={{
    marginTop: 20,
    marginLeft:100,
    borderRadius: 10,
    width: "40%",
 
    flexDirection:"row",
    
    backgroundColor: "#FF69B4",
  }}
  onPress={()=>router.push('Main')}
 
>
  Sign In
</Button>
<Text style={{marginTop:20,marginLeft:"23%",color:"gray"}}>Already have an account?  
     <Text onPress={()=>router.push('Signup')} style={{color:"black"}}> Sign In</Text>
</Text>

    </View>
  );
}
