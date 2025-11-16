import { Link } from "expo-router";
import { View, Text ,StyleSheet,Image, Pressable} from "react-native";
import useAuth from "../hooks/useAuth";


// icones URLs: https://icon-icons.com/fr/paquets-de-icones



function Navbar() {

  const {user,logout,isAuthenticated} = useAuth();

return (
  <View style={styles.navbarContainer}>

    {isAuthenticated && (
      <View style={styles.infoUser}>
        <Text style={{ color: '#fff',textAlign:'center' }}>
          Welcome, {user ? user.username : 'Guest'}
        </Text>
      </View>
    )}

    <View style={styles.navbar}>

        <Link href="/">
          <Image
            source={{ uri: 'https://images.icon-icons.com/935/PNG/512/menu-three-outlined-rounded-lines-symbol_icon-icons.com_73215.png' }}
            style={styles.icon}
          />
        </Link>

        <Link href="/pages/todos">
          <Image
            source={{ uri: 'https://images.icon-icons.com/1673/PNG/512/donealloutline_110869.png' }}
            style={styles.icon}
          />
        </Link>

        <Link href="/pages/userDetails">
          <Image
            source={{ uri: 'https://images.icon-icons.com/1415/PNG/512/ic-username_97587.png' }}
            style={styles.icon}
          />
        </Link>

      {isAuthenticated && (
        <Pressable  onPress={logout}>
          <Text style={styles.logoutText}>Logout</Text>
        </Pressable>
      )}
    </View>
  </View>
);

}

const styles = StyleSheet.create({
  navbarContainer: {
    width: '100%',
    height: '10%',
    backgroundColor: '#00000068',
    alignItems: 'center',
  },

  infoUser: {
    width: '100%',

  },

  navbar: {
    width: '100%',
    height: '50%',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginBottom: 15,
    paddingTop: 5,

  },

  icon: {
    width: 30,
    height: 30,
  },

  logoutText: {
    color: '#ff5555',
    fontWeight: '600',
    fontSize: 16,
  }
});


export default Navbar;
