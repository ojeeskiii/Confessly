import * as Linking from "expo-linking";
import * as WebBrowser from "expo-web-browser";
import { useCallback, useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";
import { WebView } from "react-native-webview";

WebBrowser.maybeCompleteAuthSession();

export default function Index() {
  const [url, setUrl] = useState("https://confesslyco.com");

  // Handle redirects BACK to the app after user logs in through Safari
  useEffect(() => {
    const subscription = Linking.addEventListener("url", (event) => {
      console.log("Returned from browser:", event.url);

      // Reload your web app after OAuth completes
      setUrl("https://confesslyco.com");
    });

    return () => subscription.remove();
  }, []);

  // Force external login/auth pages to open in Safari
  const handleShouldStartLoadWithRequest = useCallback((event: any) => {
    const link = event.url.toLowerCase();

    const shouldOpen =
      link.includes("accounts.google.com") ||
      link.includes("google.com") ||
      link.includes("oauth") ||
      link.includes("auth") ||
      link.includes("callback") ||
      link.includes("signin") ||
      link.includes("login") ||
      link.includes("replit.com/oidc-consent");

    if (shouldOpen) {
      WebBrowser.openBrowserAsync(event.url);
      return false; // Prevent WebView from loading it
    }

    return true;
  }, []);

  return (
    <View style={styles.container}>
      <WebView
        source={{ uri: url }}
        style={{ flex: 1 }}
        onShouldStartLoadWithRequest={handleShouldStartLoadWithRequest}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
