import { Text, View } from "react-native";
import { useState, useEffect } from "react";

interface HealthResponse {
  status: string;
  timestamp: string;
  service: string;
}


export default function Index() {
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchHealth = async() => {
      try {
        const res = await fetch('http://localhost:3000/health');
        if (!res.ok) throw new Error(`http ${res.status}`);
        const data = await res.json();
        setHealth(data);
      } catch (err:any){
        setError(err.message || 'failed to fetch')
      }
    }
    fetchHealth();
  },[])


  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>Mental Health</Text>
      <Text>{JSON.stringify(health, null, 2)}</Text>
    </View>
  );
}
