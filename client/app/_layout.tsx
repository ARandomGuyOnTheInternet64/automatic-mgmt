// client/app/_layout.tsx
import React from 'react';
import { View, StatusBar, StyleSheet } from 'react-native';
import AppStack from './stack'; // import our stack navigator

const Layout: React.FC = () => {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f7f7f7" />
      <AppStack />
    </View>
  );
};

export default Layout;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7f7f7',
  },
});
