import { Text } from 'react-native'
import React from 'react'
import { toast } from 'sonner-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Pressable } from 'react-native-gesture-handler';

export const Screen = () => {

  const handleDisplayToast = () => {
    toast.success('Operation successful!', {
      description: 'Everything worked as expected!',
      duration: 6000,
    });
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#b3b3b3', justifyContent: 'center', alignItems: 'center' }}>
      <Pressable onPress={handleDisplayToast} style={{ borderRadius: 24, backgroundColor: '#fff', padding: 12 }}>
        <Text style={{ color: "#000" }}>Press me!</Text>
      </Pressable>
    </SafeAreaView>
  )
}
