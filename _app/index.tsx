import React from 'react';
import { StyleSheet, View, Linking } from 'react-native';
import { WebView } from 'react-native-webview';

export default function Index() {
  // Intercept URLs before they load inside WebView
  const handleNavigation = (event: any) => {
    const url = event.url;

    // Detect Google OAuth links
    if (
      url.includes("accounts.google.com") ||
      url.includes("google.com/signin")
    ) {
      Linking.openURL(url); // open externally
      return false; // block WebView
    }

    return true;
  };

  return (
    <View style={styles.container}>
      <WebView
        source={{ uri: 'https://confesslyco.com' }}
        style={{ flex: 1 }}
        onShouldStartLoadWithRequest={handleNavigation}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});