import { useState } from 'react'
import '../App.css'
import { authUser } from '../services/api'
import { Amplify } from 'aws-amplify';
import { signIn, signOut, fetchAuthSession, getCurrentUser, signUp, confirmSignUp, resendSignUpCode } from 'aws-amplify/auth';

Amplify.configure({
  Auth: {
    Cognito: {
      userPoolId: 'eu-west-2_gBT78PpZg',
      userPoolClientId: '6ujumohcq2e93l70ieit4r8b6g',
    }
  }
});

export default function Auth({ onAuthChange }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [code, setCode] = useState('');
  const [awaitingCode, setAwaitingCode] = useState(false);


  const handleSignUp = async () => {
    console.log("Attempting to sign up with username:", username);
    try {
      const { isSignUpComplete, userId, nextStep } = await signUp({ 
        username, 
        password,
        options: {
          userAttributes: { email: username } // Add any additional attributes here
        },
      });
      console.log('Sign up successful:', isSignUpComplete, userId, nextStep);
      // log in user after successful sign up
      if (isSignUpComplete) {
        await handleSignIn();
      } else {
        console.log('Sign up requires confirmation. Please check your email for the confirmation code.');
        setAwaitingCode(true);
      }
    }
    catch (error) {
      console.error('Error signing up:', error);
    }
  }

  const followUpSignUp = async (confirmationCode) => {
    try {
      const result = await confirmSignUp({ username, confirmationCode });
      console.log('Sign up confirmation successful:', result);
      await handleSignIn(); // Log in the user after successful confirmation
    }
    catch (error) {
      // const resend =  await resendSignUpCode ({ username});
      console.error('Error confirming sign up:', error);
    }
  }


  const handleSignIn = async () => {

    if (isLoggedIn) {
      await handleLogout();
      return;
    }

    console.log("Attempting to sign in with username:", username);
    try {
      const user = await signIn({ username, password });
      console.log('Sign in successful:', user);
      setIsLoggedIn(true);
      onAuthChange({ isLoggedIn: true });
    } catch (error) {
      console.error('Error signing in:', error);
      setIsLoggedIn(false);
      onAuthChange({ isLoggedIn: false });
    }
  };

  const handleAPICalls = async () => {
    try {
      const session = await fetchAuthSession();
      if (session.isSignedIn) {
        const { idToken, accessToken } = session.tokens;
        console.log('ID Token:', idToken);
        console.log('Access Token:', accessToken);
        // Use the tokens for your API calls
      }
    } catch (error) {
      console.error('Error fetching auth session:', error);
    }
  };



  const handleLogout = async () => {
    try {
      const out = await signOut();
      console.log('Sign out successful:', out);
      setIsLoggedIn(false);
      onAuthChange({ isLoggedIn: false });
    }
    catch (error) {
      console.error('Error signing out:', error);
    }
  };


return (
  <>
    <div className="grid grid-cols-1 gap-4 p-6 border border-gray-300 rounded-md card-component flex flex-col h-full relative shadow-md">
        <input 
        type="text"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="Username"
        hidden={isLoggedIn}
        className="px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-accent focus:border-transparent shadow-sm hover:shadow-lg transition-shadow duration-300"
        
        />

        <input 
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
        hidden={isLoggedIn}
        className="px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-accent focus:border-transparent shadow-sm hover:shadow-lg transition-shadow duration-300"
         />
        <button onClick={() => { handleSignUp(); }} className="mt-4 px-6 py-2 font-bold text-white rounded-md hover:opacity-80 transition-opacity shadow-sm hover:cursor-pointer hover:bg-sky-900 bg-sky-500 hover:scale-105 transition-scale duration-300">
          {isLoggedIn ? '' : 'Sign Up'}
        </button>
        <button onClick={() => { handleSignIn(); }} className="mt-4 px-6 py-2 font-bold text-white rounded-md hover:opacity-80 transition-opacity shadow-sm hover:cursor-pointer hover:bg-sky-900 bg-sky-500 hover:scale-105 transition-scale duration-300">
          {isLoggedIn ? 'Log Out' : 'Login'}
        </button>
        {awaitingCode && !isLoggedIn && (
            <>
              <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="6-digit code" className="px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-accent focus:border-transparent shadow-sm hover:shadow-lg transition-shadow duration-300" />
              <button
               onClick={() => followUpSignUp(code)}>
                Confirm
              </button>
            </>
          )}
        <div className='text-center mt-4'>
          {isLoggedIn && 
            (
              <label className="mt-4 px-6 py-2 font-bold text-green-800 rounded-md bg-white">
                Login Successful 
              </label>
            )
          }
        </div>

    </div>

    </>
  );
}
